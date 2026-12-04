import React, { useState, useMemo, useRef } from 'react';
import {
  Sparkles,
  Check,
  ArrowRight,
  MessageCircle,
  Mail,
  Copy,
  Printer,
  ChevronDown,
  ShieldCheck,
  Users,
  Download,
  X,
  RotateCcw,
  Camera,
  Calendar,
  Compass,
  Heart,
  Briefcase,
  AlertCircle,
  ExternalLink,
  Search,
  Gift,
} from 'lucide-react';

// ============================================================================
// STRICT TYPES
// ============================================================================

type FunnelStep = 1 | 2 | 3;

interface LeadRecord {
  id: string;
  fullName: string;
  birthDateBr: string;
  email: string;
  whatsapp: string;
  isInternational: boolean;
  personalYear: number;
  personalMonth: number;
  lifePath: number;
  karmicLessons: number[];
  createdAt: string;
}

interface YearProfile {
  number: number;
  keyword: string;
  shortTag: string;
  headline: string;
  overview: string;
  workAndMoney: string;
  loveAndRelations: string;
  patternToBreak: string;
  actionChecklist: string[];
}

interface CalcResult {
  personalYear: number;
  personalMonth: number;
  lifePath: number;
  expression: number;
  karmicLessons: number[];
  cycleYearUsed: number;
  nextTurnDate: string;
  formulaSteps: string;
}

interface ToastState {
  id: number;
  message: string;
}

// ============================================================================
// NUMEROLOGY ENGINE (Pythagorean + Authentic Birthday-Turn Personal Year)
// ============================================================================

const PYTHAGOREAN_MAP: Record<string, number> = {
  A: 1, J: 1, S: 1,
  B: 2, K: 2, T: 2,
  C: 3, L: 3, U: 3,
  D: 4, M: 4, V: 4,
  E: 5, N: 5, W: 5,
  F: 6, O: 6, X: 6,
  G: 7, P: 7, Y: 7,
  H: 8, Q: 8, Z: 8,
  I: 9, R: 9,
};

function reduceToSingleDigit(num: number, preserveMasters = false): number {
  let n = Math.abs(Math.floor(num));
  while (n > 9) {
    if (preserveMasters && (n === 11 || n === 22 || n === 33)) return n;
    n = String(n)
      .split('')
      .reduce((acc, d) => acc + Number(d), 0);
  }
  return n;
}

function parseBrDate(dateStr: string): { day: number; month: number; year: number } | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(dateStr.trim());
  if (!match) return null;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  if (year < 1900 || year > 2026 || month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }
  const test = new Date(year, month - 1, day);
  if (
    test.getFullYear() !== year ||
    test.getMonth() !== month - 1 ||
    test.getDate() !== day
  ) {
    return null;
  }
  return { day, month, year };
}

function computePersonalYearReport(fullName: string, birthDateBr: string): CalcResult | null {
  const parsed = parseBrDate(birthDateBr);
  if (!parsed) return null;

  // Reference date: 04/12/2026
  const refYear = 2026;
  const refMonth = 12;
  const refDay = 4;

  // Personal year turns on the person's birthday
  const hasBirthdayPassed =
    refMonth > parsed.month || (refMonth === parsed.month && refDay >= parsed.day);
  const cycleYearUsed = hasBirthdayPassed ? refYear : refYear - 1;
  const nextTurnYear = hasBirthdayPassed ? refYear + 1 : refYear;

  const daySum = reduceToSingleDigit(parsed.day, false);
  const monthSum = reduceToSingleDigit(parsed.month, false);
  const yearSum = reduceToSingleDigit(cycleYearUsed, false);
  const personalYear = reduceToSingleDigit(daySum + monthSum + yearSum, false);
  const personalMonth = reduceToSingleDigit(personalYear + refMonth, false);

  const lifePath = reduceToSingleDigit(
    reduceToSingleDigit(parsed.day, true) +
      reduceToSingleDigit(parsed.month, true) +
      reduceToSingleDigit(parsed.year, true),
    true
  );

  const clean = fullName
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z]/g, '');

  const counts: Record<number, number> = {
    1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0,
  };
  let nameTotal = 0;
  for (const ch of clean) {
    const val = PYTHAGOREAN_MAP[ch] ?? 0;
    if (val > 0) {
      counts[val] = (counts[val] ?? 0) + 1;
      nameTotal += val;
    }
  }

  const expression = nameTotal > 0 ? reduceToSingleDigit(nameTotal, true) : 0;
  const karmicLessons = Object.entries(counts)
    .filter(([, count]) => count === 0)
    .map(([k]) => Number(k));

  const formulaSteps = `Dia (${parsed.day} → ${daySum}) + Mês (${parsed.month} → ${monthSum}) + Ano do Ciclo (${cycleYearUsed} → ${yearSum}) = ${
    daySum + monthSum + yearSum
  } → Ano Pessoal ${personalYear}`;

  const nextTurnDate = `${String(parsed.day).padStart(2, '0')}/${String(
    parsed.month
  ).padStart(2, '0')}/${nextTurnYear}`;

  return {
    personalYear,
    personalMonth,
    lifePath,
    expression,
    karmicLessons,
    cycleYearUsed,
    nextTurnDate,
    formulaSteps,
  };
}

// ============================================================================
// CONTENT DATA (1-9 Cycle, Month Energies, FAQs)
// ============================================================================

const YEAR_PROFILES: Record<number, YearProfile> = {
  1: {
    number: 1,
    keyword: 'Começar e Plantar',
    shortTag: 'Plantar • Coragem pra coisa nova',
    headline: 'Ano de plantar sementes novas e assumir o protagonismo',
    overview:
      'Você entrou no primeiro passo de um novo ciclo de 9 anos. É hora de sair da espera, iniciar projetos autorais e confiar na sua autonomia sem pedir permissão externa.',
    workAndMoney:
      'Excelente período para lançar algo próprio, mudar de posição, revisar precificação e plantar novas fontes de renda. O retorno cresce conforme sua iniciativa.',
    loveAndRelations:
      'Pede relações em que você mantenha sua individualidade. Evite repetir padrões de dependência emocional ou anulação para caber no outro.',
    patternToBreak:
      'Procrastinar decisões importantes esperando o “momento perfeito” ou validação de terceiros.',
    actionChecklist: [
      'Escolha 1 projeto principal para tirar do papel nos próximos 30 dias.',
      'Defina limites claros sobre o que não acompanha você neste novo ciclo.',
      'Anote suas metas mensais — tudo o que plantar agora reverbera até o Ano 9.',
    ],
  },
  2: {
    number: 2,
    keyword: 'Cultivar e Parcerias',
    shortTag: 'Regar com paciência • Alianças',
    headline: 'Ano de regar o que foi plantado com paciência e boas alianças',
    overview:
      'Depois da semeadura do Ano 1, o Ano 2 pede sensibilidade, diplomacia e maturação. Forçar resultados na pressa gera desgaste; ouvir sua intuição e construir pontes traz fluidez.',
    workAndMoney:
      'Momento forte para parcerias estratégicas, colaborações, atendimento próximo e refinamento de processos antes de escalar.',
    loveAndRelations:
      'Ciclo de aprofundamento afetivo e conversas sinceras. Ótimo para fortalecer vínculos saudáveis ou perceber onde falta reciprocidade.',
    patternToBreak:
      'Autoabandono para agradar todo mundo e dificuldade em dizer “não” com serenidade.',
    actionChecklist: [
      'Cultive parcerias onde a troca é equilibrada e transparente.',
      'Respeite o ritmo das respostas sem ansiedade ou controle excessivo.',
      'Dê atenção especial aos sinais da sua intuição antes de assinar acordos.',
    ],
  },
  3: {
    number: 3,
    keyword: 'Aparecer e Criar',
    shortTag: 'Comunicação • Criatividade • Expansão',
    headline: 'Ano de colocar a voz no mundo, criar e expandir conexões',
    overview:
      'A semente floresce. O Ano 3 ativa comunicação, criatividade, magnetismo pessoal e novas oportunidades sociais. Se esconder agora trava a energia natural do ciclo.',
    workAndMoney:
      'Período próspero para vendas, marketing, redes sociais, palestras, cursos e projetos criativos. Foque para não dispersar em mil frentes.',
    loveAndRelations:
      'Traz leveza, encantamento e renovação no diálogo. Conversar abertamente destrava mal-entendidos antigos.',
    patternToBreak:
      'Autocrítica exagerada, medo do julgamento alheio ou dispersão começando tudo sem concluir.',
    actionChecklist: [
      'Exponha mais o seu trabalho e sua mensagem autêntica.',
      'Escolha no máximo 3 frentes criativas para manter foco e colheita.',
      'Reserve momentos de prazer e expressão artística na rotina semanal.',
    ],
  },
  4: {
    number: 4,
    keyword: 'Construir e Firmar',
    shortTag: 'Estrutura • Trabalho • Base sólida',
    headline: 'Ano de organizar a casa, estruturar bases e construir constância',
    overview:
      'O Ano 4 pede pé no chão, método e compromisso. Pode parecer mais exigente, mas é exatamente o ano que transforma boas ideias em resultados duradouros.',
    workAndMoney:
      'Excelente para organização financeira, contratos sólidos, formação técnica e construção de patrimônio com disciplina.',
    loveAndRelations:
      'Valoriza estabilidade, lealdade e acordos claros no dia a dia. Relações frágeis pedem amadurecimento ou definição.',
    patternToBreak:
      'Rigidez excessiva, sobrecarga tentando controlar tudo sozinha ou desânimo por querer atalhos.',
    actionChecklist: [
      'Organize fluxo financeiro, reserva e rotinas de trabalho.',
      'Quebre grandes objetivos em entregas semanais mensuráveis.',
      'Cuide do corpo físico e do descanso para sustentar o ritmo.',
    ],
  },
  5: {
    number: 5,
    keyword: 'Mudar e Expandir',
    shortTag: 'Movimento • Liberdade • Virada',
    headline: 'Ano de movimento, mudanças libertadoras e novos horizontes',
    overview:
      'O vento muda de direção. O Ano 5 quebra estagnações, traz convites inesperados, viagens, viradas de rota e expansão de consciência.',
    workAndMoney:
      'Ótimo para pivotar estratégias, testar novos canais, ampliar público e sair de modelos engessados. Evite impulsividade financeira.',
    loveAndRelations:
      'Pede renovação, leveza e espaço para respirar. Relacionamentos precisam sair do piloto automático.',
    patternToBreak:
      'Medo de soltar a zona de conforto ou, no extremo oposto, agir por impulso sem direção.',
    actionChecklist: [
      'Diga sim a experiências que ampliem sua visão e rede de contatos.',
      'Avalie riscos com lucidez antes de decisões financeiras grandes.',
      'Atualize hábitos antigos que não combinam mais com quem você é.',
    ],
  },
  6: {
    number: 6,
    keyword: 'Cuidar e Harmonizar',
    shortTag: 'Casa • Família • Compromisso',
    headline: 'Ano de harmonia, vínculos verdadeiros e cuidado com o que importa',
    overview:
      'O foco se volta para lar, família, beleza, propósito e responsabilidade afetiva. É um ciclo de acolhimento e de ajustar o equilíbrio entre dar e receber.',
    workAndMoney:
      'Favorece negócios ligados a cuidado, estética, atendimento humano, consultoria e fortalecimento da reputação junto à comunidade.',
    loveAndRelations:
      'Ano clássico de compromissos mais sérios, cura familiar e redefinição de acordos afetivos com amor-próprio.',
    patternToBreak:
      'Assumir responsabilidades emocionais que não são suas e esquecer de cuidar de si mesma.',
    actionChecklist: [
      'Harmonize seu ambiente físico (casa e espaço de trabalho).',
      'Pratique limites amorosos para não se sobrecarregar pela família.',
      'Invista em relações e clientes que valorizam a sua entrega.',
    ],
  },
  7: {
    number: 7,
    keyword: 'Segurar e Aprofundar',
    shortTag: 'Sabedoria • Estudo • Intuição',
    headline: 'Ano de pausa estratégica, clareza interior e aperfeiçoamento',
    overview:
      'Nem todo ano é de correria externa. O Ano 7 é o ciclo do refinamento, do estudo profundo, da espiritualidade prática e de ouvir respostas que só aparecem no silêncio.',
    workAndMoney:
      'Momento ideal para especialização, planejamento estratégico, pesquisa e revisão de modelo antes da grande colheita do Ano 8.',
    loveAndRelations:
      'Pede profundidade e respeito ao seu espaço interno. Relações superficiais perdem sentido; conexões verdadeiras se fortalecem.',
    patternToBreak:
      'Isolamento defensivo, excesso de racionalização ou ansiedade por achar que “está parado”.',
    actionChecklist: [
      'Invista em autoconhecimento, terapia, estudos ou mentoria qualificada.',
      'Evite decisões apressadas no calor da emoção — analise com calma.',
      'Preserve momentos semanais de silêncio e reconexão espiritual.',
    ],
  },
  8: {
    number: 8,
    keyword: 'Colher e Prosperar',
    shortTag: 'Dinheiro • Reconhecimento • Poder pessoal',
    headline: 'Ano de colheita material, autoridade e expansão financeira',
    overview:
      'O Ano 8 traz o retorno proporcional ao que você construiu nos últimos sete anos. É tempo de assumir seu valor, negociar melhor e materializar conquistas concretas.',
    workAndMoney:
      'Ciclo de alta potência para faturamento, promoções, liderança, investimentos conscientes e reconhecimento profissional.',
    loveAndRelations:
      'Pede equilíbrio entre ambição e presença afetiva, além de relações baseadas em admiração mútua.',
    patternToBreak:
      'Crenças de não merecimento ou medo de cobrar o valor justo pelo seu trabalho.',
    actionChecklist: [
      'Revise preços, contratos e metas financeiras com postura de liderança.',
      'Invista onde já existe tração comprovada e retorno claro.',
      'Equilibre conquistas materiais com saúde emocional e ética.',
    ],
  },
  9: {
    number: 9,
    keyword: 'Soltar e Encerrar',
    shortTag: 'Limpar o terreno • Fechar ciclos',
    headline: 'Ano de limpeza energética, perdão e encerramento consciente',
    overview:
      'Você está fechando um ciclo de 9 anos. Tudo o que já cumpriu seu papel pede despedida leve para abrir espaço para o renascimento do próximo Ano 1.',
    workAndMoney:
      'Hora de encerrar projetos que drenam energia, finalizar pendências e preparar a base do novo ciclo com propósito ampliado.',
    loveAndRelations:
      'Período de cura profunda, perdão e clareza: o que é verdadeiro se renova; o que desgasta se encerra.',
    patternToBreak:
      'Apego ao passado, insistir em portas já fechadas ou carregar culpas antigas para o próximo ciclo.',
    actionChecklist: [
      'Liste o que você não quer levar para o próximo ciclo e encerre pendências.',
      'Pratique desapego material, digital e emocional.',
      'Planeje com calma o que deseja plantar quando seu próximo aniversário chegar.',
    ],
  },
};

const MONTH_KEYWORDS: Record<number, string> = {
  1: 'Iniciativa e decisões rápidas',
  2: 'Paciência, escuta e parcerias',
  3: 'Comunicação, visibilidade e criatividade',
  4: 'Organização, foco e fechamento de tarefas',
  5: 'Movimento, flexibilidade e novidades',
  6: 'Acolhimento, família e ajustes afetivos',
  7: 'Reflexão, revisão estratégica e intuição',
  8: 'Negociações, colheita e finanças',
  9: 'Desapego, limpeza e fechamento de ciclo',
};

const FAQ_ITEMS = [
  {
    q: 'O que aparece no meu resultado grátis?',
    a: 'Na hora, você vê na tela o número do seu Ano Pessoal (com a conta transparente feita na sua frente), o direcionamento para trabalho, dinheiro e amor, o padrão que pede mudança, o clima do mês atual e quantas lições/bloqueios aparecem no seu nome de nascimento.',
  },
  {
    q: 'Por que pede o nome completo de nascimento?',
    a: 'A data de nascimento mostra em qual estação do ciclo de 9 anos você está. O nome completo de nascimento (como está na certidão) permite olhar o seu Caminho de Expressão e identificar possíveis padrões repetitivos ou ausências vibracionais.',
  },
  {
    q: 'O resultado já aparece na tela ou só chega depois?',
    a: 'Ele aparece imediatamente na tela assim que você confirma seus dados, e você ainda pode enviar o resumo pronto para o seu WhatsApp ou e-mail com um clique para consultar sempre que precisar.',
  },
  {
    q: 'Quando o meu Ano Pessoal muda?',
    a: 'Na Numerologia, o seu Ano Pessoal vira oficialmente na data do seu aniversário. Por isso o nosso cálculo já verifica se você já fez aniversário neste ano para entregar o número exato do ciclo que você está vivendo hoje.',
  },
  {
    q: 'Posso calcular para outra pessoa?',
    a: 'Sim! Basta informar o nome completo de nascimento e a data da pessoa. Depois do resultado, você pode clicar em “Calcular para outra pessoa” quantas vezes quiser.',
  },
  {
    q: 'Como funciona o atendimento completo com a Nádia Freitas?',
    a: 'Além deste cálculo gratuito, a Nádia realiza consultas 100% online de Mapa Numerológico completo, Tarot Terapêutico e Mesa Radiônica / Quântica para desbloqueio de padrões.',
  },
];

const INITIAL_LEADS: LeadRecord[] = [
  {
    id: 'lead-1',
    fullName: 'Mariana Souza Almeida',
    birthDateBr: '18/04/1991',
    email: 'mariana.almeida@email.com',
    whatsapp: '(11) 98412-3309',
    isInternational: false,
    personalYear: 6,
    personalMonth: 9,
    lifePath: 5,
    karmicLessons: [2, 7, 8],
    createdAt: '04/12/2026 11:18',
  },
  {
    id: 'lead-2',
    fullName: 'Camila Ferreira Rocha',
    birthDateBr: '25/09/1987',
    email: 'camila.rocha@email.com',
    whatsapp: '(11) 99204-7715',
    isInternational: false,
    personalYear: 8,
    personalMonth: 2,
    lifePath: 5,
    karmicLessons: [2, 7],
    createdAt: '04/12/2026 12:42',
  },
  {
    id: 'lead-3',
    fullName: 'Rafael Henrique Costa',
    birthDateBr: '03/11/1994',
    email: 'rafael.costa@email.com',
    whatsapp: '(11) 97530-1182',
    isInternational: false,
    personalYear: 6,
    personalMonth: 9,
    lifePath: 1,
    karmicLessons: [4, 7],
    createdAt: '04/12/2026 13:27',
  },
];

// ============================================================================
// UTILITIES
// ============================================================================

function formatDateInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

function formatBrPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function copyTextFallback(text: string): boolean {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      void navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback below
  }
  try {
    const el = document.createElement('textarea');
    el.value = text;
    el.style.position = 'fixed';
    el.style.left = '-9999px';
    document.body.appendChild(el);
    el.focus();
    el.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function App() {
  // Funnel form state
  const [step, setStep] = useState<FunnelStep>(1);
  const [fullName, setFullName] = useState('');
  const [birthDateBr, setBirthDateBr] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [isInternational, setIsInternational] = useState(false);

  // Validation error states
  const [step1Error, setStep1Error] = useState('');
  const [emailError, setEmailError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [contactHintError, setContactHintError] = useState('');

  // Result & UI state
  const [result, setResult] = useState<CalcResult | null>(null);
  const [selectedCyclePreview, setSelectedCyclePreview] = useState<number>(1);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [leadSearch, setLeadSearch] = useState('');
  const [leads, setLeads] = useState<LeadRecord[]>(INITIAL_LEADS);
  const [toasts, setToasts] = useState<ToastState[]>([]);

  // Optional real profile picture upload (so Renan can drop Nádia's real IG photo)
  const [profilePhotoUrl, setProfilePhotoUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const calculatorRef = useRef<HTMLElement | null>(null);

  const notify = (message: string) => {
    const id = Date.now() + Math.floor(Math.random() * 999);
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  };

  const scrollToCalculator = () => {
    calculatorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProfilePhotoUrl(reader.result);
        notify('Foto de perfil da Nádia aplicada no protótipo.');
      }
    };
    reader.readAsDataURL(file);
  };

  const firstName = useMemo(() => {
    const trimmed = fullName.trim();
    if (!trimmed) return 'Consulente';
    return trimmed.split(/\s+/)[0];
  }, [fullName]);

  // Step 1 -> Step 2
  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep1Error('');
    if (fullName.trim().length < 3) {
      setStep1Error('Informe seu nome completo de nascimento.');
      return;
    }
    const parsed = parseBrDate(birthDateBr);
    if (!parsed) {
      setStep1Error('Confira a data de nascimento no formato DD/MM/AAAA.');
      return;
    }
    setStep(2);
  };

  // Step 2 -> Step 3 (Show Result Immediately + Save Lead)
  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError('');
    setPhoneError('');
    setContactHintError('');

    const trimmedEmail = email.trim();
    const trimmedPhone = whatsapp.trim();
    const phoneDigits = trimmedPhone.replace(/\D/g, '');

    let hasErr = false;

    if (!trimmedEmail && !trimmedPhone) {
      setContactHintError('Informe pelo menos seu WhatsApp ou seu e-mail para liberar o resultado.');
      setEmailError('Confira o e-mail.');
      setPhoneError('Confira o WhatsApp com DDD, por exemplo: (11) 99999-0000');
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setEmailError('Confira o e-mail.');
      hasErr = true;
    }

    if (trimmedPhone) {
      if (isInternational) {
        if (phoneDigits.length < 8) {
          setPhoneError('Confira o número com DDI, por exemplo: +351 912 345 678');
          hasErr = true;
        }
      } else if (phoneDigits.length < 10 || phoneDigits.length > 11) {
        setPhoneError('Confira o WhatsApp com DDD, por exemplo: (11) 99999-0000');
        hasErr = true;
      }
    }

    if (hasErr) return;

    const computed = computePersonalYearReport(fullName, birthDateBr);
    if (!computed) {
      setStep(1);
      setStep1Error('Confira a data de nascimento.');
      return;
    }

    setResult(computed);
    setSelectedCyclePreview(computed.personalYear);
    setStep(3);

    const now = new Date();
    const stamp = `${String(now.getDate()).padStart(2, '0')}/${String(
      now.getMonth() + 1
    ).padStart(2, '0')}/${now.getFullYear()} ${String(now.getHours()).padStart(
      2,
      '0'
    )}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newLead: LeadRecord = {
      id: `lead-${Date.now()}`,
      fullName: fullName.trim(),
      birthDateBr,
      email: trimmedEmail || 'Não informado',
      whatsapp: trimmedPhone || 'Não informado',
      isInternational,
      personalYear: computed.personalYear,
      personalMonth: computed.personalMonth,
      lifePath: computed.lifePath,
      karmicLessons: computed.karmicLessons,
      createdAt: stamp,
    };

    setLeads((prev) => [newLead, ...prev]);
    notify('Resultado calculado e cadastro salvo na base da Nádia.');
  };

  const buildShareText = (): string => {
    if (!result) return '';
    const profile = YEAR_PROFILES[result.personalYear];
    return [
      `✨ *Meu Ano Pessoal ${result.personalYear} — ${profile.keyword}*`,
      `Calculado por Nádia Freitas (@nadiafreitasnumerologia)`,
      '',
      `👤 Nome: ${fullName.trim()}`,
      `🎂 Nascimento: ${birthDateBr}`,
      `🔢 Conta: ${result.formulaSteps}`,
      `🔄 Próxima virada do seu ciclo: ${result.nextTurnDate}`,
      '',
      `💫 *Resumo do seu ano:* ${profile.headline}. ${profile.overview}`,
      `💼 *Trabalho & Dinheiro:* ${profile.workAndMoney}`,
      `❤️ *Amor & Vínculos:* ${profile.loveAndRelations}`,
      `🔮 *Padrão para observar:* ${profile.patternToBreak}`,
      `📅 *Clima do Mês Atual (Mês Pessoal ${result.personalMonth}):* ${MONTH_KEYWORDS[result.personalMonth]}`,
      `🧭 *Caminho de Vida:* ${result.lifePath} | *Bloqueios/Lições no nome:* ${
        result.karmicLessons.length > 0 ? result.karmicLessons.join(', ') : 'Nenhum bloqueio ausente'
      }`,
      '',
      `Conheça o atendimento completo: https://www.instagram.com/nadiafreitasnumerologia/`,
    ].join('\n');
  };

  const handleSendWhatsApp = () => {
    if (!result) return;
    const text = buildShareText();
    const digits = whatsapp.replace(/\D/g, '');
    let url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    if (digits.length >= 10) {
      const targetPhone = isInternational
        ? digits
        : digits.startsWith('55')
        ? digits
        : `55${digits}`;
      url = `https://wa.me/${targetPhone}?text=${encodeURIComponent(text)}`;
    }
    copyTextFallback(text);
    window.open(url, '_blank', 'noopener,noreferrer');
    notify('Abrindo WhatsApp com seu resultado (e texto copiado).');
  };

  const handleSendEmail = () => {
    if (!result) return;
    const profile = YEAR_PROFILES[result.personalYear];
    const subject = `Seu Ano Pessoal ${result.personalYear} (${profile.keyword}) — Nádia Freitas`;
    const body = buildShareText().replace(/\*/g, '');
    const to = email.trim();
    const mailto = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    copyTextFallback(body);
    window.open(mailto, '_blank', 'noopener,noreferrer');
    notify('Abrindo seu app de e-mail com o resultado preenchido.');
  };

  const handleCopyResult = () => {
    if (!result) return;
    copyTextFallback(buildShareText().replace(/\*/g, ''));
    notify('Resultado completo copiado para a área de transferência.');
  };

  const handleResetForAnotherPerson = () => {
    setFullName('');
    setBirthDateBr('');
    setResult(null);
    setStep1Error('');
    setEmailError('');
    setPhoneError('');
    setContactHintError('');
    setStep(1);
    scrollToCalculator();
  };

  const handleExportCsv = () => {
    const header = [
      'Data Cadastro',
      'Nome Completo',
      'Nascimento',
      'Ano Pessoal',
      'Mês Pessoal',
      'Caminho de Vida',
      'Lições/Bloqueios',
      'WhatsApp',
      'E-mail',
    ];
    const rows = leads.map((l) => [
      l.createdAt,
      `"${l.fullName.replace(/"/g, '""')}"`,
      l.birthDateBr,
      String(l.personalYear),
      String(l.personalMonth),
      String(l.lifePath),
      `"${l.karmicLessons.join(', ')}"`,
      `"${l.whatsapp}"`,
      `"${l.email}"`,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    try {
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'cadastros_ano_pessoal_nadia_freitas.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      notify('Base de cadastros exportada em CSV.');
    } catch {
      copyTextFallback(csv);
      notify('CSV copiado para a área de transferência.');
    }
  };

  const filteredLeads = useMemo(() => {
    const q = leadSearch.trim().toLowerCase();
    if (!q) return leads;
    return leads.filter(
      (l) =>
        l.fullName.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.whatsapp.toLowerCase().includes(q) ||
        String(l.personalYear) === q
    );
  }, [leads, leadSearch]);

  const activeProfile = result ? YEAR_PROFILES[result.personalYear] : null;
  const previewCycleProfile = YEAR_PROFILES[selectedCyclePreview];

  // ============================================================================
  // RENDER
  // ============================================================================

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2F241D] font-sans antialiased selection:bg-[#E7D8BE]">
      {/* Hidden input for optional profile picture upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handlePhotoUpload}
        className="hidden"
      />

      {/* Floating Toasts */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="px-4 py-3 rounded-xl bg-[#2F241D] text-[#FAF7F2] border border-[#524033] shadow-lg text-xs sm:text-sm flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#DFB968] shrink-0" />
            <span>{t.message}</span>
          </div>
        ))}
      </div>

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-[#FAF7F2]/95 backdrop-blur border-b border-[#E8DEC9]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Clique para carregar a foto real do Instagram da Nádia"
              className="relative group w-10 h-10 rounded-full border-2 border-[#C8A15A] bg-[#F3ECE2] overflow-hidden flex items-center justify-center shrink-0"
            >
              {profilePhotoUrl ? (
                <img
                  src={profilePhotoUrl}
                  alt="Nádia Freitas"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-sm font-semibold tracking-wider text-[#6D5229]">
                  NF
                </span>
              )}
              <span className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white">
                <Camera className="w-3.5 h-3.5" />
              </span>
            </button>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#2F241D] truncate">
                Nádia Freitas <span className="text-[#A8844A] font-normal">· Numerologia</span>
              </p>
              <p className="text-[11px] text-[#7A6C5F] truncate">
                @nadiafreitasnumerologia
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#DFD2BC] bg-white hover:bg-[#F3ECE2] text-xs font-medium text-[#5A4B40] transition"
            >
              <Camera className="w-3.5 h-3.5 text-[#A8844A]" />
              Foto do Perfil
            </button>
            <button
              type="button"
              onClick={() => setAdminOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#2F241D] hover:bg-[#46362B] text-[#FAF7F2] text-xs font-medium transition shadow-sm"
            >
              <Users className="w-3.5 h-3.5 text-[#DFB968]" />
              <span>Cadastros ({leads.length})</span>
            </button>
          </div>
        </div>
      </header>

      {/* ================================================================== */}
      {/* HERO SECTION                                                       */}
      {/* ================================================================== */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 pb-8 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F3ECE2] border border-[#E4D5BC] text-xs font-medium text-[#8C6828] mb-5">
          <Sparkles className="w-3.5 h-3.5" />
          Numerologia • Tarot • Mesa Radiônica
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#251C16] leading-[1.12]">
          Descubra seu Ano Pessoal no dinheiro, no trabalho e no amor
        </h1>

        <p className="mt-4 text-base sm:text-lg text-[#5E5146] max-w-2xl mx-auto leading-relaxed">
          Comece em 1 minuto, de graça: digite seu nome de nascimento e sua data e veja{' '}
          <strong className="text-[#2F241D]">na hora aqui na tela</strong> em qual ciclo você está e o que precisa mudar.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={scrollToCalculator}
            className="w-full sm:w-auto px-7 py-3.5 rounded-2xl font-semibold text-sm sm:text-base text-[#231910] bg-gradient-to-b from-[#F4D88B] via-[#E5B85B] to-[#CE9938] hover:brightness-105 shadow-md border border-[#C69335] inline-flex items-center justify-center gap-2 transition"
          >
            Ver o meu ano de graça agora
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-3 text-xs text-[#7A6C5F]">
          100% grátis · sem cartão · resultado na hora na tela
        </p>

        {/* Signature Card */}
        <div className="mt-8 inline-flex flex-col sm:flex-row items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-white border border-[#E8DEC9] shadow-sm text-left max-w-xl">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-12 h-12 rounded-full border-2 border-[#C8A15A] bg-[#F3ECE2] overflow-hidden flex items-center justify-center shrink-0"
            title="Clique para inserir a foto da Nádia"
          >
            {profilePhotoUrl ? (
              <img
                src={profilePhotoUrl}
                alt="Nádia Freitas"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-sm font-bold text-[#7A5B2A]">NF</span>
            )}
          </button>
          <div>
            <p className="text-sm italic text-[#3A2C22]">
              “Você repete padrões? Sabe quais? Descubra o que precisa mudar e comece sua transformação.”
            </p>
            <p className="text-xs text-[#8C6828] font-medium mt-1">
              Nádia Freitas · Numeróloga, Taróloga e Terapeuta Quântica
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* CALCULATOR FUNNEL (STEPS 1, 2 & INSTANT ON-SCREEN RESULT)          */}
      {/* ================================================================== */}
      <section
        ref={calculatorRef}
        id="calculadora"
        className="max-w-2xl mx-auto px-4 sm:px-6 pb-16 scroll-mt-20"
      >
        {/* STEP 1 OF 2 */}
        {step === 1 && (
          <div className="text-center">
            <p className="text-xs sm:text-sm font-semibold text-[#9B7228]">
              Resultado grátis
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#251C16] mt-1">
              Quando você nasceu?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5E5146] max-w-lg mx-auto leading-relaxed">
              Com a data, a conta do seu ano sai na hora. Com o nome completo, eu também olho se o seu nome forma algum bloqueio.
            </p>

            <form
              onSubmit={handleStep1Submit}
              className="mt-6 bg-white rounded-3xl border border-[#EAE0CE] shadow-[0_12px_36px_rgba(58,44,34,0.08)] p-6 sm:p-8 text-left space-y-5"
            >
              <div>
                <label
                  htmlFor="nome-completo"
                  className="block text-sm font-semibold text-[#251C16] mb-2"
                >
                  Nome completo de nascimento
                </label>
                <input
                  id="nome-completo"
                  type="text"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    setStep1Error('');
                  }}
                  placeholder="Como está na sua certidão"
                  className="w-full rounded-2xl border-2 border-[#E3D9C7] focus:border-[#D6A647] focus:outline-none px-4 py-3.5 text-base text-[#251C16] placeholder:text-[#9D9184] bg-white transition"
                />
                <p className="mt-2 text-xs text-[#7A6C5F] leading-relaxed">
                  Com acento, se tiver. Casou e mudou o sobrenome? Use o de nascimento.
                </p>
              </div>

              <div>
                <label
                  htmlFor="data-nascimento"
                  className="block text-sm font-semibold text-[#251C16] mb-2"
                >
                  Data de nascimento
                </label>
                <input
                  id="data-nascimento"
                  type="text"
                  inputMode="numeric"
                  value={birthDateBr}
                  onChange={(e) => {
                    setBirthDateBr(formatDateInput(e.target.value));
                    setStep1Error('');
                  }}
                  placeholder="DD/MM/AAAA"
                  maxLength={10}
                  className="w-full rounded-2xl border-2 border-[#E3D9C7] focus:border-[#D6A647] focus:outline-none px-4 py-3.5 text-base text-[#251C16] placeholder:text-[#9D9184] bg-white transition"
                />
              </div>

              {step1Error && (
                <p className="text-xs font-medium text-[#9F2D3A] flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  {step1Error}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-4 rounded-2xl font-bold text-base text-[#231910] bg-gradient-to-b from-[#F5DC93] via-[#E5B85B] to-[#CE9938] hover:brightness-105 shadow-md border border-[#C69335] transition"
              >
                Fazer a minha conta
              </button>

              <p className="text-center text-xs text-[#7A6C5F]">
                Passo 1 de 2 · grátis, sem cartão
              </p>
            </form>
          </div>
        )}

        {/* STEP 2 OF 2 (LEAD CAPTURE) */}
        {step === 2 && (
          <form
            onSubmit={handleStep2Submit}
            className="bg-white rounded-3xl border border-[#EAE0CE] shadow-[0_12px_36px_rgba(58,44,34,0.08)] p-6 sm:p-8 text-left space-y-5"
          >
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#251C16] leading-tight">
                Pronto pra conta. Onde eu te mando o resultado?
              </h2>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-[#4A3E35]">
                <Check className="w-4 h-4 text-emerald-600 stroke-[2.8]" />
                <span>
                  {firstName}, {birthDateBr}
                </span>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="font-semibold text-[#9B7228] underline underline-offset-2 hover:text-[#7A581B]"
                >
                  alterar
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="lead-email"
                className="block text-sm font-semibold text-[#251C16] mb-2"
              >
                Seu e-mail
              </label>
              <input
                id="lead-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError('');
                  setContactHintError('');
                }}
                placeholder="pra guardar o link do resultado"
                className={`w-full rounded-2xl border-2 px-4 py-3.5 text-base text-[#251C16] placeholder:text-[#9D9184] focus:outline-none transition ${
                  emailError
                    ? 'border-[#A63A46] bg-[#FFF9FA]'
                    : 'border-[#E6C57A] focus:border-[#C99635] bg-white'
                }`}
              />
              {emailError && (
                <p className="mt-1.5 text-xs font-semibold text-[#9F2D3A]">
                  {emailError}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="lead-whatsapp"
                className="block text-sm font-semibold text-[#251C16] mb-2"
              >
                {isInternational ? 'WhatsApp com DDI (exterior)' : 'WhatsApp com DDD'}
              </label>
              <input
                id="lead-whatsapp"
                type="tel"
                value={whatsapp}
                onChange={(e) => {
                  const val = isInternational
                    ? e.target.value
                    : formatBrPhone(e.target.value);
                  setWhatsapp(val);
                  setPhoneError('');
                  setContactHintError('');
                }}
                placeholder={isInternational ? '+351 912 345 678' : '(11) 90000-0000'}
                className={`w-full rounded-2xl border-2 px-4 py-3.5 text-base text-[#251C16] placeholder:text-[#9D9184] focus:outline-none transition ${
                  phoneError
                    ? 'border-[#A63A46] bg-[#FFF9FA]'
                    : 'border-[#E3D9C7] focus:border-[#C99635] bg-white'
                }`}
              />

              <button
                type="button"
                onClick={() => {
                  setIsInternational((v) => !v);
                  setWhatsapp('');
                  setPhoneError('');
                }}
                className="mt-2 text-xs text-[#6E6054] underline underline-offset-2 hover:text-[#251C16]"
              >
                {isInternational ? 'moro no Brasil (usar DDD)' : 'moro fora do Brasil'}
              </button>

              {phoneError && (
                <p className="mt-2 text-xs font-semibold text-[#9F2D3A]">
                  {phoneError}
                </p>
              )}
            </div>

            {contactHintError && (
              <p className="text-xs font-medium text-[#9F2D3A] bg-[#FFF4F5] border border-[#F0C6CC] rounded-xl px-3 py-2">
                {contactHintError}
              </p>
            )}

            <p className="text-xs text-[#6E6054] leading-relaxed">
              O resultado já abre <strong>aqui na tela</strong> e você poderá enviar no WhatsApp ou e-mail. Para parar avisos do seu ano, responda SAIR.{' '}
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="underline underline-offset-2 text-[#5A4B40] hover:text-[#251C16]"
              >
                Privacidade
              </button>
            </p>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl font-bold text-base text-[#231910] bg-gradient-to-b from-[#F5DC93] via-[#E5B85B] to-[#CE9938] hover:brightness-105 shadow-md border border-[#C69335] transition"
            >
              Ver o meu Ano Pessoal
            </button>

            <p className="text-center text-xs text-[#7A6C5F]">
              Grátis de verdade. Sem cartão, pronto em segundos na sua tela.
            </p>
          </form>
        )}

        {/* STEP 3: INSTANT ON-SCREEN RESULT */}
        {step === 3 && result && activeProfile && (
          <div className="space-y-5">
            {/* Hero Result Card */}
            <div className="rounded-3xl overflow-hidden border border-[#DFD0B5] shadow-[0_14px_40px_rgba(58,44,34,0.12)] bg-white">
              <div className="bg-gradient-to-br from-[#2B2019] via-[#3A2C22] to-[#231A14] text-[#FAF7F2] p-6 sm:p-8 text-center relative">
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#E6C57A] font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  Resultado de {firstName}
                </span>

                <div className="my-4 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full border-2 border-[#DFB968] bg-[#FAF7F2]/10 flex flex-col items-center justify-center shadow-inner">
                    <span className="text-[10px] uppercase tracking-widest text-[#E6C57A]">
                      Ano
                    </span>
                    <span className="text-4xl font-bold text-white leading-none">
                      {result.personalYear}
                    </span>
                  </div>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  Ano Pessoal {result.personalYear}: {activeProfile.keyword}
                </h2>
                <p className="mt-2 text-sm text-[#E0D4C3] max-w-lg mx-auto">
                  {activeProfile.headline}
                </p>

                {/* Formula Pill */}
                <div className="mt-5 inline-block px-4 py-2 rounded-xl bg-white/10 border border-[#DFB968]/30 text-xs text-[#F2E7D3]">
                  {result.formulaSteps}
                </div>
                <p className="mt-2 text-[11px] text-[#CBBBA6]">
                  Ciclo vigente até o seu próximo aniversário em{' '}
                  <strong className="text-white">{result.nextTurnDate}</strong>.
                </p>
              </div>

              {/* Action Bar: Send WhatsApp / Email / Copy / Print */}
              <div className="p-4 sm:p-5 bg-[#F6F0E6] border-b border-[#E8DEC9] flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={handleSendWhatsApp}
                  className="px-4 py-2.5 rounded-xl bg-[#256D48] hover:bg-[#1E5B3B] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shadow-sm transition"
                >
                  <MessageCircle className="w-4 h-4" />
                  Enviar no WhatsApp
                </button>
                <button
                  type="button"
                  onClick={handleSendEmail}
                  className="px-4 py-2.5 rounded-xl bg-[#3A2C22] hover:bg-[#524033] text-[#FAF7F2] text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shadow-sm transition"
                >
                  <Mail className="w-4 h-4 text-[#DFB968]" />
                  Enviar por E-mail
                </button>
                <button
                  type="button"
                  onClick={handleCopyResult}
                  className="px-3.5 py-2.5 rounded-xl bg-white hover:bg-[#EFE7DA] text-[#3A2C22] border border-[#D8CBB8] text-xs font-medium inline-flex items-center gap-1.5 transition"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Copiar
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-3.5 py-2.5 rounded-xl bg-white hover:bg-[#EFE7DA] text-[#3A2C22] border border-[#D8CBB8] text-xs font-medium inline-flex items-center gap-1.5 transition"
                >
                  <Printer className="w-3.5 h-3.5" />
                  PDF / Imprimir
                </button>
              </div>

              {/* Detailed Reading */}
              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#9B7228]">
                    O que esse ano pede de você
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#4A3D33] leading-relaxed">
                    {activeProfile.overview}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EAE0CE]">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#2F241D]">
                      <Briefcase className="w-4 h-4 text-[#A8844A]" />
                      Dinheiro & Trabalho
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-[#5E5146] leading-relaxed">
                      {activeProfile.workAndMoney}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EAE0CE]">
                    <div className="flex items-center gap-2 text-sm font-semibold text-[#2F241D]">
                      <Heart className="w-4 h-4 text-[#A8844A]" />
                      Amor & Relacionamentos
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-[#5E5146] leading-relaxed">
                      {activeProfile.loveAndRelations}
                    </p>
                  </div>
                </div>

                {/* Pattern to Break (Nádia's Signature Bio Angle) */}
                <div className="p-4 sm:p-5 rounded-2xl bg-[#FFF9ED] border border-[#E7D09B]">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#7B561A]">
                    <Compass className="w-4 h-4" />
                    Padrão repetitivo para observar e mudar
                  </div>
                  <p className="mt-1.5 text-sm text-[#4A3B2B] leading-relaxed">
                    {activeProfile.patternToBreak}
                  </p>
                </div>

                {/* Current Month + Name Analysis */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-white border border-[#E5D9C8]">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#7A6C5F]">
                        Clima de Dezembro
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F3ECE2] text-[#8C6828] text-xs font-bold">
                        Mês Pessoal {result.personalMonth}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-medium text-[#2F241D]">
                      {MONTH_KEYWORDS[result.personalMonth]}
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-white border border-[#E5D9C8]">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#7A6C5F]">
                        Análise do seu Nome
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F3ECE2] text-[#8C6828] text-xs font-bold">
                        Caminho {result.lifePath}
                      </span>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-[#5E5146]">
                      {result.karmicLessons.length > 0 ? (
                        <>
                          Seu nome de nascimento aponta{' '}
                          <strong className="text-[#2F241D]">
                            {result.karmicLessons.length} ponto(s) de atenção/bloqueio
                          </strong>{' '}
                          (vibrações {result.karmicLessons.join(', ')}).
                        </>
                      ) : (
                        'Seu nome reúne todas as vibrações de 1 a 9 de forma equilibrada.'
                      )}
                    </p>
                  </div>
                </div>

                {/* Action Checklist */}
                <div>
                  <h3 className="text-sm font-bold text-[#2F241D] mb-2.5">
                    3 passos práticos para aproveitar o seu Ano {result.personalYear}
                  </h3>
                  <ul className="space-y-2">
                    {activeProfile.actionChecklist.map((tip) => (
                      <li
                        key={tip}
                        className="flex items-start gap-2.5 text-sm text-[#4A3D33]"
                      >
                        <Check className="w-4 h-4 text-[#A8844A] shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Upsell / Next Step with Nádia */}
                <div className="rounded-2xl bg-[#3A2C22] text-[#FAF7F2] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[#E6C57A] font-semibold">
                      Próximo passo com Nádia Freitas
                    </p>
                    <h4 className="text-base sm:text-lg font-bold mt-1">
                      Quer destravar os bloqueios do seu nome e ver seu ano mês a mês?
                    </h4>
                    <p className="text-xs sm:text-sm text-[#D8CBB8] mt-1">
                      Atendimento 100% online de Mapa Numerológico, Tarot e Mesa Radiônica.
                    </p>
                  </div>
                  <a
                    href="https://pay.kiwify.com.br/9OUR08V"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-5 py-3 rounded-xl font-bold text-xs sm:text-sm text-[#231910] bg-gradient-to-b from-[#F4D88B] to-[#CE9938] hover:brightness-105 inline-flex items-center justify-center gap-1.5 shrink-0 transition"
                  >
                    Agendar consulta <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-[#7A6C5F]">
                  <button
                    type="button"
                    onClick={handleResetForAnotherPerson}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#8C6828] hover:underline"
                  >
                    <Gift className="w-3.5 h-3.5" />
                    Calcular o Ano Pessoal de outra pessoa
                  </button>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1 text-[#6E6054] hover:text-[#2F241D]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Alterar e-mail / WhatsApp
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ================================================================== */}
      {/* DARK COCOA & GOLD SECTION: THE 9-YEAR CYCLE                        */}
      {/* ================================================================== */}
      <section className="bg-gradient-to-b from-[#1E1712] via-[#261D16] to-[#1A1410] text-[#FAF7F2] py-16 px-4 sm:px-6 border-y border-[#3E3024]">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-[#DFB968] font-semibold">
            O calendário que você nunca leu
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold mt-2">
            Tem ano de plantar e tem ano de colher
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#CFC2B2] max-w-2xl mx-auto leading-relaxed">
            A sua data de nascimento marca um ciclo de 9 anos. Cada ano pede um movimento diferente. Toque nos números abaixo para explorar cada estação do ciclo:
          </p>

          {/* Interactive 1-9 Selector */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => {
              const isSelected = selectedCyclePreview === num;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => setSelectedCyclePreview(num)}
                  className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full font-bold text-base transition border ${
                    isSelected
                      ? 'bg-gradient-to-b from-[#F4D88B] to-[#CE9938] text-[#231910] border-[#F4D88B] scale-110 shadow-lg'
                      : 'bg-white/5 text-[#E5D9C8] border-[#4B3A2C] hover:border-[#C9A15A]'
                  }`}
                >
                  {num}
                </button>
              );
            })}
          </div>

          {/* Selected Year Preview Card */}
          <div className="mt-6 max-w-2xl mx-auto rounded-2xl bg-white/5 border border-[#DFB968]/30 p-5 sm:p-6 text-left">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#DFB968]">
                Ano Pessoal {previewCycleProfile.number}
              </span>
              <span className="text-xs text-[#CFC2B2]">
                {previewCycleProfile.shortTag}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mt-1.5">
              {previewCycleProfile.keyword}
            </h3>
            <p className="mt-2 text-sm text-[#D9CCBC] leading-relaxed">
              {previewCycleProfile.overview}
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToCalculator}
            className="mt-8 px-7 py-3.5 rounded-2xl font-bold text-sm text-[#231910] bg-gradient-to-b from-[#F4D88B] to-[#CE9938] hover:brightness-105 inline-flex items-center gap-2 transition"
          >
            Descobrir qual é o meu ano <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* ================================================================== */}
      {/* HOW TO USE YOUR RESULT                                             */}
      {/* ================================================================== */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#9B7228] font-semibold">
            Depois da conta
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#251C16] mt-1">
            Como usar o seu Ano Pessoal na prática
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              n: '1',
              title: 'Leia com calma',
              desc: 'Separe cinco minutos sem pressa e compare cada ponto do resultado com o que você está vivendo agora.',
            },
            {
              n: '2',
              title: 'Identifique o padrão',
              desc: 'Anote o que ressoou mais forte — perceber o padrão repetitivo já é o primeiro passo da mudança.',
            },
            {
              n: '3',
              title: 'Salve no WhatsApp ou e-mail',
              desc: 'Guarde o resumo do seu ano para reler antes de tomar decisões de trabalho, dinheiro ou relacionamentos.',
            },
            {
              n: '4',
              title: 'Acompanhe até o aniversário',
              desc: 'O seu Ano Pessoal só vira na data do seu aniversário. Revisite seu resultado na virada de cada mês.',
            },
          ].map((item) => (
            <div
              key={item.n}
              className="bg-white rounded-2xl border border-[#EAE0CE] p-5 flex items-start gap-4"
            >
              <span className="w-9 h-9 rounded-full bg-[#F3ECE2] border border-[#E2D2B7] text-[#8C6828] font-bold text-sm flex items-center justify-center shrink-0">
                {item.n}
              </span>
              <div>
                <h3 className="text-base font-semibold text-[#251C16]">{item.title}</h3>
                <p className="text-sm text-[#5E5146] mt-1 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================================================================== */}
      {/* FAQ ACCORDION                                                      */}
      {/* ================================================================== */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-16">
        <div className="text-center mb-8">
          <p className="text-xs uppercase tracking-[0.2em] text-[#9B7228] font-semibold">
            Antes de começar
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#251C16] mt-1">
            Perguntas frequentes
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div
                key={item.q}
                className="bg-white rounded-2xl border border-[#EAE0CE] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 font-semibold text-sm sm:text-base text-[#251C16]"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#9B7228] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-[#5E5146] leading-relaxed border-t border-[#F2EAE0] pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ================================================================== */}
      {/* FOOTER                                                             */}
      {/* ================================================================== */}
      <footer className="border-t border-[#E8DEC9] bg-[#F4EFE6] py-8 px-4 sm:px-6 text-center text-xs text-[#6E6054] space-y-2">
        <p className="font-semibold text-[#2F241D]">
          Nádia Freitas · Numerologia | Tarot | Mesa Radiônica
        </p>
        <p>
          Numerologia é uma ferramenta de autoconhecimento e não substitui acompanhamento médico, psicológico ou jurídico.
        </p>
        <div className="flex items-center justify-center gap-4 pt-1">
          <a
            href="https://www.instagram.com/nadiafreitasnumerologia/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#8C6828] hover:underline"
          >
            @nadiafreitasnumerologia
          </a>
          <span>•</span>
          <button
            type="button"
            onClick={() => setPrivacyOpen(true)}
            className="hover:underline"
          >
            Privacidade
          </button>
        </div>
      </footer>

      {/* ================================================================== */}
      {/* MODAL: PRIVACIDADE                                                 */}
      {/* ================================================================== */}
      {privacyOpen && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-[#E5D9C8] max-w-md w-full p-6 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#251C16] flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#A8844A]" />
                Política de Privacidade
              </h3>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="p-1 rounded-lg hover:bg-[#F3ECE2]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs sm:text-sm text-[#5E5146] leading-relaxed">
              Seu nome, data de nascimento, e-mail e WhatsApp são usados exclusivamente para calcular seu Ano Pessoal, enviar o resumo solicitado e compartilhar conteúdos ou avisos da Nádia Freitas sobre seu ciclo anual.
            </p>
            <p className="text-xs sm:text-sm text-[#5E5146] leading-relaxed">
              Seus dados nunca são vendidos a terceiros. Você pode solicitar a remoção do cadastro a qualquer momento respondendo <strong>SAIR</strong> no WhatsApp.
            </p>
            <button
              type="button"
              onClick={() => setPrivacyOpen(false)}
              className="w-full py-2.5 rounded-xl bg-[#2F241D] text-white text-xs font-semibold"
            >
              Entendi
            </button>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* DRAWER / MODAL: BASE DE CADASTROS DA NÁDIA (LEADS CRM)             */}
      {/* ================================================================== */}
      {adminOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex justify-end">
          <div className="bg-[#FAF7F2] w-full max-w-xl h-full overflow-y-auto p-5 sm:p-6 shadow-2xl border-l border-[#E5D9C8] flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-[#E5D9C8]">
              <div>
                <h3 className="text-base font-bold text-[#251C16]">
                  Base de Cadastros — Nádia Freitas
                </h3>
                <p className="text-xs text-[#7A6C5F]">
                  {leads.length} lead(s) capturado(s) pela calculadora de Ano Pessoal
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAdminOpen(false)}
                className="p-2 rounded-xl bg-white border border-[#E5D9C8] hover:bg-[#F3ECE2]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="my-4 flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#7A6C5F] absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={leadSearch}
                  onChange={(e) => setLeadSearch(e.target.value)}
                  placeholder="Buscar por nome, WhatsApp, e-mail ou ano..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#D8CBB8] bg-white text-xs sm:text-sm"
                />
              </div>
              <button
                type="button"
                onClick={handleExportCsv}
                className="px-3.5 py-2 rounded-xl bg-[#2F241D] hover:bg-[#46362B] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 shrink-0"
              >
                <Download className="w-3.5 h-3.5 text-[#DFB968]" />
                Exportar CSV
              </button>
            </div>

            <div className="space-y-3 flex-1">
              {filteredLeads.map((lead) => (
                <div
                  key={lead.id}
                  className="bg-white rounded-2xl border border-[#E5D9C8] p-4 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-[#251C16]">{lead.fullName}</p>
                      <p className="text-xs text-[#7A6C5F] flex items-center gap-1.5 mt-0.5">
                        <Calendar className="w-3 h-3" />
                        Nasc.: {lead.birthDateBr} • Capturado em {lead.createdAt}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#FFF5DF] border border-[#E7D09B] text-[#8C6828] text-xs font-bold shrink-0">
                      Ano {lead.personalYear}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#5E5146] pt-1">
                    <p className="truncate">
                      <strong className="text-[#2F241D]">WhatsApp:</strong> {lead.whatsapp}
                    </p>
                    <p className="truncate">
                      <strong className="text-[#2F241D]">E-mail:</strong> {lead.email}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#F2EAE0] text-[11px] text-[#7A6C5F]">
                    <span>
                      Caminho {lead.lifePath} • Mês {lead.personalMonth}
                    </span>
                    {lead.whatsapp !== 'Não informado' && (
                      <a
                        href={`https://wa.me/${
                          lead.isInternational
                            ? lead.whatsapp.replace(/\D/g, '')
                            : `55${lead.whatsapp.replace(/\D/g, '')}`
                        }?text=${encodeURIComponent(
                          `Oi ${lead.fullName.split(' ')[0]}! Aqui é a Nádia Freitas. Vi que você calculou seu Ano Pessoal ${lead.personalYear} na minha página. O que mais fez sentido pra você?`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#256D48] hover:underline inline-flex items-center gap-1"
                      >
                        <MessageCircle className="w-3.5 h-3.5" /> Chamar no WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              ))}

              {filteredLeads.length === 0 && (
                <p className="text-center text-sm text-[#7A6C5F] py-8">
                  Nenhum cadastro encontrado para essa busca.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
