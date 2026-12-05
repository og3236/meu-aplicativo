import React, { useState } from 'react';

const NOMES_DISPONIVEIS = [
  'Mira', 'Zaia', 'Carolina', 'Júlia', 'Sadi', 'Ione',
  'Tainá', 'Nara', 'Maya', 'Kora', 'Gaia', 'Yara',
  'Nala', 'Luma', 'Zuri', 'Aura'
];

export default function App() {
  const [etapaInicial, setEtapaInicial] = useState('idade');
  const [modoJovem, setModoJovem] = useState(false);
  const [pinParental, setPinParental] = useState('');
  const [pinDigitado, setPinDigitado] = useState('');
  const [comercioLiberado, setComercioLiberado] = useState(false);
  const [erroPin, setErroPin] = useState('');

  const [aba, setAba] = useState('agente');
  const [nomeIA, setNomeIA] = useState('Mira');
  const [escolhendoNome, setEscolhendoNome] = useState(false);
  const [entrada, setEntrada] = useState('');

  const [mensagens, setMensagens] = useState([
    {
      autor: 'ia',
      texto: 'Olá! Sem e-mail, sem selfie e 100% sob seu controle. Toque no meu nome acima para escolher entre os 16 nomes. Como posso ajudar hoje?',
    },
  ]);

  const [prescricao, setPrescricao] = useState('');
  const [disponivel, setDisponivel] = useState('');
  const [diluente, setDiluente] = useState('');
  const [resultadoMl, setResultadoMl] = useState(null);

  const [produto, setProduto] = useState('');
  const [bairro, setBairro] = useState('');
  const [anuncios, setAnuncios] = useState([
    { id: 1, item: 'Pão Caseiro Artesanal', local: 'Jardim Europa', tempo: 'Agora' },
    { id: 2, item: 'Manutenção de Celulares', local: 'Centro', tempo: 'Há 10 min' },
  ]);

  if (etapaInicial === 'idade') {
    return (
      <div className="min-h-screen bg-[#f6f7f9] text-gray-900 flex flex-col justify-center items-center p-6 font-sans">
        <div className="max-w-sm w-full space-y-6 text-center">
          <img
            src="/IMG_9242.PNG"
            alt="Avatar HJ"
            className="w-20 h-20 rounded-full object-cover border-2 border-blue-700 mx-auto shadow-md"
          />
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Bem-vindo(a) ao HJ</h1>
            <p className="text-xs text-gray-500 mt-1">
              Sem cadastro • Sem coleta de dados • Proteção ativa
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <button
              onClick={() => {
                setModoJovem(true);
                setEtapaInicial('criar_pin');
              }}
              className="w-full bg-white hover:bg-gray-50 border border-gray-300 p-4 rounded-2xl text-left shadow-sm transition"
            >
              <div className="font-bold text-sm text-gray-900">Tenho entre 13 e 16 anos</div>
              <div className="text-xs text-gray-500 mt-0.5">
                Ativa controle dos pais (PIN de 6 dígitos) conforme ECA Digital
              </div>
            </button>

            <button
              onClick={() => {
                setModoJovem(false);
                setComercioLiberado(true);
                setEtapaInicial('app');
              }}
              className="w-full bg-blue-700 hover:bg-blue-800 text-white p-4 rounded-2xl text-left shadow-sm transition"
            >
              <div className="font-bold text-sm">Tenho 17 anos ou mais</div>
              <div className="text-xs text-blue-100 mt-0.5">
                Acesso direto a todas as ferramentas e comércio local
              </div>
            </button>
          </div>

          <p className="text-[11px] text-gray-400">
            Menores de 13 anos não têm permissão de acesso. Proibido conteúdo sexual ou ilícito.
          </p>
        </div>
      </div>
    );
  }

  if (etapaInicial === 'criar_pin') {
    return (
      <div className="min-h-screen bg-[#f6f7f9] text-gray-900 flex flex-col justify-center items-center p-6 font-sans">
        <div className="max-w-sm w-full space-y-6 text-center">
          <img
            src="/IMG_9242.PNG"
            alt="Avatar HJ"
            className="w-16 h-16 rounded-full object-cover border-2 border-blue-700 mx-auto"
          />
          <div>
            <h1 className="text-xl font-bold">PIN dos Pais (6 dígitos)</h1>
            <p className="text-xs text-gray-500 mt-1">
              Um responsável deve definir 6 números para proteger negociações e contatos externos.
            </p>
          </div>

          <input
            type="password"
            inputMode="numeric"
            maxLength={6}
            placeholder="● ● ● ● ● ●"
            value={pinParental}
            onChange={(e) => setPinParental(e.target.value.replace(/\D/g, ''))}
            className="w-full text-center tracking-[0.6em] text-xl font-bold bg-white border-2 border-blue-700 rounded-2xl py-3.5 outline-none"
          />

          <button
            disabled={pinParental.length !== 6}
            onClick={() => setEtapaInicial('app')}
            className={`w-full py-3.5 rounded-full font-bold text-sm transition ${
              pinParental.length === 6
                ? 'bg-blue-700 text-white shadow-sm'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Confirmar
          </button>
        </div>
      </div>
    );
  }

  const selecionarNome = (novoNome) => {
    setNomeIA(novoNome);
    setEscolhendoNome(false);
    setMensagens((prev) => [
      ...prev,
      { autor: 'ia', texto: `Pronto! Agora pode me chamar de ${novoNome}. Como posso ajudar?` },
    ]);
  };

  const enviarPedido = (texto) => {
    const t = texto.trim();
    if (!t) return;

    if (/(sexo|porno|nude|pelada|pelado|xxx)/i.test(t)) {
      setMensagens((prev) => [
        ...prev,
        { autor: 'ia', texto: '🛡️ Conteúdo bloqueado pelas regras de segurança.' },
      ]);
      setEntrada('');
      return;
    }

    let resposta = `Entendido. ${nomeIA} está organizando "${t}" localmente para você.`;
    if (t.toLowerCase().includes('anatomia') || t.toLowerCase().includes('fisiologia')) {
      resposta = 'Anatomia estuda a estrutura do corpo; Fisiologia estuda o funcionamento e equilíbrio (homeostase). Veja os resumos na aba Saúde.';
    } else if (t.toLowerCase().includes('msf') || t.toLowerCase().includes('sus')) {
      resposta = 'Saúde Coletiva e Médicos Sem Fronteiras atuam com equidade, prevenção e atendimento humanitário imparcial.';
    }

    setMensagens((prev) => [...prev, { autor: 'user', texto: t }, { autor: 'ia', texto: resposta }]);
    setEntrada('');
  };

  const calcularDose = (e) => {
    e.preventDefault();
    const p = parseFloat(prescricao);
    const d = parseFloat(disponivel);
    const v = parseFloat(diluente);
    if (p > 0 && d > 0 && v > 0) {
      setResultadoMl(((p * v) / d).toFixed(2));
    }
  };

  const publicarLocal = (e) => {
    e.preventDefault();
    if (!produto.trim() || !bairro.trim()) return;
    setAnuncios([{ id: Date.now(), item: produto.trim(), local: bairro.trim(), tempo: 'Agora' }, ...anuncios]);
    setProduto('');
    setBairro('');
  };

  const validarPinParaComercio = (e) => {
    e.preventDefault();
    if (pinDigitado === pinParental) {
      setComercioLiberado(true);
      setErroPin('');
      setPinDigitado('');
    } else {
      setErroPin('PIN incorreto. Peça ao responsável.');
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f7f9] text-gray-900 flex flex-col justify-between font-sans">
      <header className="pt-6 pb-3 px-4 max-w-lg w-full mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/IMG_9242.PNG"
              alt={nomeIA}
              className="w-12 h-12 rounded-full object-cover border-2 border-blue-700 shadow-sm"
            />
            <div>
              <button
                onClick={() => setEscolhendoNome(!escolhendoNome)}
                className="flex items-center gap-1.5 font-bold text-base hover:text-blue-700 transition"
              >
                <span>{nomeIA}</span>
                <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full font-semibold">
                  Trocar nome ▾
                </span>
              </button>
              <p className="text-[11px] text-gray-500">
                {modoJovem ? 'Modo Jovem Protegido (PIN Ativo)' : 'Modo Livre • Privado'}
              </p>
            </div>
          </div>

          <button
            onClick={() => setAba('emergencia')}
            className="bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm"
          >
            🚨 100 / 180 / 192
          </button>
        </div>

        {escolhendoNome && (
          <div className="mt-3 bg-white p-3 rounded-2xl border shadow-sm space-y-2">
            <div className="text-[11px] font-bold text-gray-500">Escolha o nome da sua IA:</div>
            <div className="flex flex-wrap gap-1.5">
              {NOMES_DISPONIVEIS.map((nome) => (
                <button
                  key={nome}
                  onClick={() => selecionarNome(nome)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                    nomeIA === nome
                      ? 'bg-blue-700 text-white'
                      : 'bg-gray-100 hover:bg-blue-50 text-gray-800'
                  }`}
                >
                  {nome}
                </button>
              ))}
            </div>
          </div>
        )}

        <nav className="grid grid-cols-4 gap-1.5 mt-4 bg-gray-200/70 p-1 rounded-2xl text-xs font-semibold">
          <button
            onClick={() => setAba('agente')}
            className={`py-2 rounded-xl transition ${aba === 'agente' ? 'bg-white shadow-sm text-blue-700' : 'text-gray-600'}`}
          >
            Agente
          </button>
          <button
            onClick={() => setAba('saude')}
