import { Vibration } from 'react-native';
import * as Haptics from 'expo-haptics';
import { AudioPlayer, createAudioPlayer, setAudioModeAsync } from 'expo-audio';

const somAlarme = require('../../assets/sounds/alarme.wav');

let playerAtivo: AudioPlayer | null = null;
let alarmeTocando = false;

export async function tocarSomTomei(): Promise<void> {
  try {
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  } catch (erro) {
    console.error('Erro ao disparar haptic:', erro);
  }
}

export async function iniciarAlarme(): Promise<void> {
  if (alarmeTocando) return;
  alarmeTocando = true;

  try {
    Vibration.vibrate([0, 500, 300, 500], true);

    await setAudioModeAsync({
      playsInSilentMode: true,
      shouldPlayInBackground: false,
      interruptionMode: 'duckOthers',
    });

    if (playerAtivo) {
      playerAtivo.remove();
      playerAtivo = null;
    }

    const player = createAudioPlayer(somAlarme);
    player.loop = true;
    player.volume = 1.0;
    player.play();
    playerAtivo = player;
  } catch (erro) {
    console.error('Erro ao iniciar alarme:', erro);
  }
}

export function pararAlarme(): void {
  alarmeTocando = false;
  Vibration.cancel();

  if (playerAtivo) {
    try {
      playerAtivo.pause();
      playerAtivo.remove();
    } catch (erro) {
      console.error('Erro ao parar alarme:', erro);
    }
    playerAtivo = null;
  }
}
