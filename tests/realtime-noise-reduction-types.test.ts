import type {
  RealtimeSession,
  SessionUpdateEvent,
} from 'openai/resources/realtime/realtime';

describe('Realtime input_audio_noise_reduction nullable type', () => {
  test('accepts null to disable noise reduction on RealtimeSession and SessionUpdateEvent', () => {
    const session: RealtimeSession = {
      input_audio_noise_reduction: null,
    };
    const updateEvent: SessionUpdateEvent = {
      type: 'session.update',
      session: {
        input_audio_noise_reduction: null,
      },
    };
    expect(session.input_audio_noise_reduction).toBeNull();
    expect(updateEvent.session.input_audio_noise_reduction).toBeNull();
  });
});
