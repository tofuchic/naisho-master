import { nodewhisper } from 'nodejs-whisper';
import fetch from 'node-fetch';
import { transcribeAudio } from '../src/utils/transcription';

jest.mock('nodejs-whisper', () => ({
  nodewhisper: jest.fn(),
}));
jest.mock('node-fetch', () => jest.fn());

const mockNodewhisper = nodewhisper as jest.Mock;
const mockFetch = fetch as unknown as jest.Mock;

describe('音声文字起こし', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, 'log').mockImplementation(() => undefined);
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('Whisper結果をLLM補正して返す', async () => {
    mockNodewhisper.mockResolvedValue('元の文字起こし');
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({ content: '補正後の文字起こし' }),
    } as never);

    const result = await transcribeAudio('/仮想パス/音声.wav', true);

    expect(result).toBe('補正後の文字起こし');
    expect(mockNodewhisper).toHaveBeenCalledWith(
      '/仮想パス/音声.wav',
      expect.objectContaining({
        modelName: 'base',
        withCuda: false,
        whisperOptions: expect.objectContaining({
          language: 'ja',
          outputInText: true,
        }),
      })
    );
    expect(mockFetch).toHaveBeenCalledWith(
      'http://localhost:8080/completion',
      expect.objectContaining({ method: 'POST' })
    );
  });

  it('LLM補正に失敗した場合は元の文字起こしを返す', async () => {
    mockNodewhisper.mockResolvedValue('元の文字起こし');
    mockFetch.mockResolvedValue({
      ok: false,
      statusText: 'Unavailable',
    } as never);

    const result = await transcribeAudio('/仮想パス/音声.wav');

    expect(result).toBe('元の文字起こし');
  });

  it('Whisperが失敗した場合はエラーを呼び出し元へ返し、LLMを呼ばない', async () => {
    mockNodewhisper.mockRejectedValue(new Error('Whisper failed'));

    await expect(transcribeAudio('/仮想パス/音声.wav')).rejects.toThrow(
      'Whisper failed'
    );
    expect(mockFetch).not.toHaveBeenCalled();
  });
});
