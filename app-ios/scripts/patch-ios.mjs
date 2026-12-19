// Adds the iPhone permission texts (in Portuguese) to Info.plist. Safe to run many times.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
const p = new URL('../ios/App/App/Info.plist', import.meta.url);
if (!existsSync(p)) { console.log('ios/ ainda não existe'); process.exit(0); }
let s = readFileSync(p, 'utf8');
const keys = {
  NSCameraUsageDescription: 'O PrompterDub usa a câmera para gravar os seus vídeos e ler o movimento dos lábios.',
  NSMicrophoneUsageDescription: 'O PrompterDub usa o microfone para gravar a sua voz e fazer a transcrição para a dublagem.',
  NSSpeechRecognitionUsageDescription: 'O PrompterDub reconhece a sua fala para o texto acompanhar a sua voz.',
  NSPhotoLibraryAddUsageDescription: 'O PrompterDub salva os vídeos gravados e dublados na sua galeria de fotos.',
  NSPhotoLibraryUsageDescription: 'O PrompterDub salva os vídeos gravados e dublados na sua galeria de fotos.'
};
for (const [k, v] of Object.entries(keys)) {
  if (s.includes(`<key>${k}</key>`)) s = s.replace(new RegExp(`(<key>${k}</key>\\s*<string>)[^<]*(</string>)`), `$1${v}$2`);
  else s = s.replace(/<dict>\n/, `<dict>\n\t<key>${k}</key>\n\t<string>${v}</string>\n`);
}
s = s.replace(/(<key>CFBundleDevelopmentRegion<\/key>\s*<string>)[^<]*(<\/string>)/, '$1pt-BR$2');
s = s.replace(/<string>armv7<\/string>/, '<string>arm64</string>');
writeFileSync(p, s);
console.log('Info.plist: permissões configuradas');
