import { useState, useEffect, useCallback } from 'react';

export const HOME_SPEECH_TEXT =
  "Bem-vindo ao Desenrola Bar e Restaurante, gastronomia de brasa e boteco autêntico. " +
  "Estamos localizados na Rua Padre Raposo, número 424, Mooca, São Paulo, CEP 03118-000, com telefone (11) 2729-7354. " +
  "Funcionamos todos os dias, abertos a partir das 11h30, servindo chopp trincando a menos dois graus celsius. " +
  "Nosso atendimento é realizado exclusivamente por ordem de chegada, portanto a casa não trabalha com reservas. " +
  "Nosso cardápio conta com cortes nobres grelhados na brasa, como picanha e costela no bafo cozida por 12 horas, torresmo crocante enrolado à pururuca, além da nossa tradicional feijoada completa, acompanhada de couve fininha na manteiga, farofa artesanal, laranja e arroz soltinho. " +
  "Você pode consultar e abrir o nosso Cardápio Digital a qualquer momento direto na sua mesa ou através do botão no site. Desfrute da nossa experiência!";

export const LOCATION_SPEECH_TEXT =
  "Bem-vindo ao guia de localização do Desenrola Bar e Restaurante. " +
  "Estamos localizados na Rua Padre Raposo, número 424, no tradicional bairro da Mooca em São Paulo, CEP 03118-000. " +
  "Estamos a poucos passos do Clube Atlético Juventus e da famosa Rua da Mooca. " +
  "Não fazemos reservas, o atendimento é por ordem de chegada todos os dias a partir das onze e meia da manhã até o último cliente. " +
  "Para chegar de carro, o acesso é direto pela Radial Leste ou Avenida Paes de Barros. " +
  "De transporte público, você pode descer na estação Bresser-Mooca do metrô ou na estação Juventus-Mooca da CPTM e pegar um carro de aplicativo por cerca de seis minutos. Esperamos por você!";

export function useSpeechNarrator(text = HOME_SPEECH_TEXT) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window && window.speechSynthesis.speaking) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const toggleSpeech = useCallback(() => {
    if (!('speechSynthesis' in window)) {
      alert('Seu navegador não possui suporte para síntese de voz.');
      return;
    }

    if (window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'pt-BR';
    utterance.rate = 1.02;
    utterance.pitch = 1.0;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }, [text]);

  return { isSpeaking, toggleSpeech };
}
