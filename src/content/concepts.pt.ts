import type { ConceptDef } from "../engine/types";

// Nas perguntas "mc" a primeira opção é a correta: o motor baralha-as.
export const conceptsPt: ConceptDef[] = [
  // 1.1
  { id: "c1.1.1", type: "mc", prompt: "O que é um elemento químico?", options: ["Uma substância formada por átomos do mesmo tipo", "Uma mistura de muitas substâncias", "Um tipo de energia", "Um ser vivo muito pequeno"], explanation: "Todos os átomos de um elemento são do mesmo tipo. Por exemplo, o ouro só tem átomos de ouro." },
  { id: "c1.1.2", type: "mc", prompt: "Quantos elementos químicos se conhecem hoje?", options: ["118", "20", "50", "1000"], explanation: "Conhecem-se 118, mas para começar basta aprender os mais importantes." },
  { id: "c1.1.3", type: "mc", prompt: "A água (H₂O) é formada por…", options: ["Hidrogénio e oxigénio", "Hélio e oxigénio", "Hidrogénio e azoto", "Carbono e oxigénio"], explanation: "H é o hidrogénio e O é o oxigénio. O 2 indica que há dois átomos de hidrogénio." },
  { id: "c1.1.4", type: "tf", prompt: "O oxigénio é o gás de que precisamos para respirar", answer: true, explanation: "Respiramos o oxigénio (O) do ar." },
  { id: "c1.1.5", type: "tf", prompt: "O símbolo do azoto é «Ni»", answer: false, explanation: "O azoto é N. «Ni» é o níquel, outro elemento." },
  { id: "c1.1.6", type: "mc", prompt: "A grafite do teu lápis e os diamantes são feitos do mesmo elemento. Qual?", options: ["Carbono", "Azoto", "Hidrogénio", "Oxigénio"], explanation: "A grafite e o diamante são carbono puro, organizado de forma diferente." },
  { id: "c1.1.7", type: "mc", prompt: "O ar que respiramos é, sobretudo…", options: ["Azoto", "Oxigénio", "Hidrogénio", "Carbono"], explanation: "Quase 78% do ar é azoto e só cerca de 21% é oxigénio." },
  { id: "c1.1.8", type: "tf", prompt: "Cada elemento tem um símbolo de uma ou duas letras", answer: true, explanation: "Por exemplo, C (carbono) ou He (hélio)." },

  // 1.2
  { id: "c1.2.1", type: "mc", prompt: "Qual é a forma correta de escrever o símbolo do hélio?", options: ["He", "HE", "he", "hE"], explanation: "A primeira letra é sempre maiúscula e a segunda minúscula." },
  { id: "c1.2.2", type: "mc", prompt: "Num símbolo de duas letras…", options: ["A primeira é maiúscula e a segunda minúscula", "As duas são maiúsculas", "As duas são minúsculas", "A primeira é minúscula e a segunda maiúscula"], explanation: "Escrevem-se todos assim: He, Ne, Li, Mg…" },
  { id: "c1.2.3", type: "tf", prompt: "«MG» é uma forma correta de escrever o magnésio", answer: false, explanation: "Escreve-se Mg: o g é minúsculo." },
  { id: "c1.2.4", type: "mc", prompt: "Os balões que flutuam no ar estão cheios de…", options: ["Hélio", "Oxigénio", "Azoto", "Néon"], explanation: "O hélio é mais leve do que o ar e não arde." },
  { id: "c1.2.5", type: "mc", prompt: "Os letreiros luminosos de luz vermelho-alaranjada contêm…", options: ["Néon", "Hélio", "Lítio", "Magnésio"], explanation: "O néon brilha quando a eletricidade passa por ele." },
  { id: "c1.2.6", type: "mc", prompt: "As baterias dos telemóveis têm…", options: ["Lítio", "Magnésio", "Néon", "Hélio"], explanation: "As baterias de iões de lítio são leves e recarregáveis." },
  { id: "c1.2.7", type: "tf", prompt: "«Co» e «CO» significam o mesmo", answer: false, explanation: "Co é o cobalto (um elemento). CO é um composto de carbono e oxigénio. Uma maiúscula muda tudo!" },
  { id: "c1.2.8", type: "mc", prompt: "Que símbolo está mal escrito?", options: ["nE", "Li", "Mg", "He"], explanation: "O néon escreve-se Ne." },

  // 1.3
  { id: "c1.3.1", type: "mc", prompt: "A medalha do primeiro lugar é de ouro. O seu símbolo é…", options: ["Au", "Ag", "Ou", "O"], explanation: "Vem do latim «aurum». Ag é a prata e O o oxigénio." },
  { id: "c1.3.2", type: "mc", prompt: "Os fios elétricos de casa costumam ser de…", options: ["Cobre", "Ferro", "Ouro", "Alumínio"], explanation: "O cobre conduz muito bem a eletricidade e é barato." },
  { id: "c1.3.3", type: "mc", prompt: "As latas de refrigerante e o «papel de prata» da cozinha são de…", options: ["Alumínio", "Prata", "Ferro", "Cobre"], explanation: "Embora lhe chamemos «papel de prata», é alumínio." },
  { id: "c1.3.4", type: "mc", prompt: "Um íman atrai os clipes porque são feitos de…", options: ["Ferro", "Cobre", "Alumínio", "Ouro"], explanation: "Os clipes são de aço, que é quase todo ferro." },
  { id: "c1.3.5", type: "tf", prompt: "O símbolo da prata é «Pr»", answer: false, explanation: "É Ag, do latim «argentum»." },
  { id: "c1.3.6", type: "mc", prompt: "Qual destes NÃO é um metal?", options: ["Oxigénio", "Ferro", "Cobre", "Alumínio"], explanation: "O oxigénio é um gás e não é um metal." },
  { id: "c1.3.7", type: "tf", prompt: "O oxigénio e o ouro têm o mesmo símbolo", answer: false, explanation: "O oxigénio é O e o ouro é Au." },
  { id: "c1.3.8", type: "mc", prompt: "O ferro deixado à chuva fica coberto por uma camada castanha. O que é?", options: ["Ferrugem", "Ouro", "Cobre", "Sal"], explanation: "O ferro reage com o oxigénio e a água e enferruja." },

  // 1.4
  { id: "c1.4.1", type: "mc", prompt: "Que símbolo tem só uma letra?", options: ["C", "Cu", "He", "Ne"], explanation: "C é o carbono." },
  { id: "c1.4.2", type: "tf", prompt: "Todos os metais são de cor cinzenta", answer: false, explanation: "O ouro é amarelo e o cobre é avermelhado." },

  // 2.1
  { id: "c2.1.1", type: "mc", prompt: "O que indica o número atómico (Z)?", options: ["O número de protões do núcleo", "O número de átomos", "A massa do elemento", "O ano em que foi descoberto"], explanation: "Cada elemento tem o seu próprio número de protões." },
  { id: "c2.1.2", type: "mc", prompt: "Que elemento tem Z = 1?", options: ["Hidrogénio", "Hélio", "Lítio", "Oxigénio"], explanation: "O hidrogénio é o primeiro da tabela: tem 1 protão." },
  { id: "c2.1.3", type: "tf", prompt: "Os elementos da tabela periódica estão ordenados pelo seu número atómico", answer: true, explanation: "Vão do menor para o maior Z: H (1), He (2), Li (3)…" },
  { id: "c2.1.4", type: "mc", prompt: "Um átomo de carbono tem 6 protões. Qual é o seu Z?", options: ["6", "12", "3", "8"], explanation: "Z = número de protões." },
  { id: "c2.1.5", type: "mc", prompt: "Que elemento vem logo a seguir ao carbono?", options: ["Azoto", "Oxigénio", "Boro", "Néon"], explanation: "O C tem Z = 6 e o N tem Z = 7." },
  { id: "c2.1.6", type: "mc", prompt: "Qual é o símbolo do flúor?", options: ["F", "Fl", "Fu", "Fr"], explanation: "Só uma letra: F. (Fr é o frâncio.)" },
  { id: "c2.1.7", type: "tf", prompt: "Dois elementos diferentes podem ter o mesmo número atómico", answer: false, explanation: "O Z é como o cartão de cidadão do elemento: não se repete." },
  { id: "c2.1.8", type: "mc", prompt: "O boro e o berílio começam por B. Qual é o símbolo do berílio?", options: ["Be", "B", "Br", "Bi"], explanation: "O boro é B e o berílio é Be." },

  // 2.2
  { id: "c2.2.1", type: "mc", prompt: "Qual é o símbolo do enxofre?", options: ["S", "Si", "En", "Na"], explanation: "Vem do latim «sulphur». Si é o silício." },
  { id: "c2.2.2", type: "mc", prompt: "Os chips dos computadores são fabricados com…", options: ["Silício", "Enxofre", "Sódio", "Cloro"], explanation: "Por isso uma zona da Califórnia se chama Silicon Valley." },
  { id: "c2.2.3", type: "mc", prompt: "O sal de cozinha é cloreto de sódio. Que elementos tem?", options: ["Na e Cl", "S e Cl", "So e Cl", "Na e C"], explanation: "Na é o sódio e Cl o cloro." },
  { id: "c2.2.4", type: "mc", prompt: "Que elemento se usa para desinfetar a água das piscinas?", options: ["Cloro", "Árgon", "Fósforo", "Magnésio"], explanation: "Aquele «cheiro a piscina» é por causa do cloro." },
  { id: "c2.2.5", type: "tf", prompt: "«Ar» é o símbolo da prata", answer: false, explanation: "Ar é o árgon; a prata é Ag." },
  { id: "c2.2.6", type: "mc", prompt: "A lixa das caixas de fósforos contém…", options: ["Fósforo", "Sódio", "Árgon", "Alumínio"], explanation: "Ao riscar, o fósforo vermelho ajuda a acender. Em português, o pauzinho também se chama «fósforo»!" },
  { id: "c2.2.7", type: "mc", prompt: "Quantos elementos há no período 3?", options: ["8", "2", "18", "10"], explanation: "Do sódio (Na) ao árgon (Ar)." },
  { id: "c2.2.8", type: "tf", prompt: "O árgon é um gás usado dentro de algumas lâmpadas", answer: true, explanation: "Como quase não reage, protege o filamento." },

  // 2.3
  { id: "c2.3.1", type: "mc", prompt: "Porque é que o símbolo do sódio é Na?", options: ["Vem do seu nome em latim, «natrium»", "É uma abreviatura de «nada»", "Foi escolhido ao acaso", "Vem de «sal natural» em inglês"], explanation: "Muitos símbolos vêm do latim." },
  { id: "c2.3.2", type: "mc", prompt: "Que elemento é K?", options: ["Potássio", "Crípton", "Cálcio", "Fósforo"], explanation: "Do latim «kalium». O crípton é Kr." },
  { id: "c2.3.3", type: "mc", prompt: "Que elemento é P?", options: ["Fósforo", "Potássio", "Chumbo", "Prata"], explanation: "P = fósforo. O potássio é K." },
  { id: "c2.3.4", type: "mc", prompt: "Qual é o símbolo do chumbo?", options: ["Pb", "Ch", "Po", "P"], explanation: "Do latim «plumbum». Em inglês, canalizador diz-se «plumber»." },
  { id: "c2.3.5", type: "mc", prompt: "Hg vem de «hydrargyrum», que significa «prata líquida». Que elemento é?", options: ["Mercúrio", "Prata", "Ferro", "Hélio"], explanation: "É um metal prateado e líquido." },
  { id: "c2.3.6", type: "tf", prompt: "O símbolo do ferro, Fe, vem do latim «ferrum»", answer: true, explanation: "Como em «ferrovia» ou «ferragens»." },
  { id: "c2.3.7", type: "mc", prompt: "Que par está correto?", options: ["Ag – prata", "Ag – ouro", "Au – prata", "Pt – prata"], explanation: "Ag de «argentum» (prata) e Au de «aurum» (ouro)." },
  { id: "c2.3.8", type: "tf", prompt: "O mercúrio é um metal líquido à temperatura ambiente", answer: true, explanation: "É o único metal assim." },
  { id: "c2.3.9", type: "mc", prompt: "Cu vem de «cuprum», porque os romanos extraíam este metal da ilha de…", options: ["Chipre", "Creta", "Sicília", "Sardenha"], explanation: "Chipre («Cyprus») tinha grandes minas de cobre." },

  // 2.4
  { id: "c2.4.1", type: "mc", prompt: "O leite e os ossos são ricos em…", options: ["Cálcio", "Potássio", "Zinco", "Chumbo"], explanation: "O cálcio fortalece os ossos e os dentes." },
  { id: "c2.4.2", type: "mc", prompt: "A banana é famosa por ter muito…", options: ["Potássio", "Cálcio", "Zinco", "Mercúrio"], explanation: "O potássio (K) ajuda os músculos a funcionar bem." },
  { id: "c2.4.3", type: "mc", prompt: "Qual é o símbolo do cálcio?", options: ["Ca", "C", "Cl", "K"], explanation: "C é o carbono, Cl o cloro e K o potássio." },
  { id: "c2.4.4", type: "tf", prompt: "O símbolo do zinco é Zn", answer: true, explanation: "Zn, com o n minúsculo." },
  { id: "c2.4.5", type: "mc", prompt: "Para que o ferro não enferruje, é revestido com uma camada de…", options: ["Zinco", "Cálcio", "Potássio", "Sódio"], explanation: "É o ferro galvanizado das vedações e dos candeeiros de rua." },
  { id: "c2.4.6", type: "tf", prompt: "O chumbo era usado em canos, mas hoje evita-se porque é tóxico", answer: true, explanation: "O chumbo é prejudicial para a saúde." },
  { id: "c2.4.7", type: "mc", prompt: "Qual é o número atómico do cálcio?", options: ["20", "19", "12", "2"], explanation: "O cálcio fecha os primeiros 20 elementos." },
  { id: "c2.4.8", type: "mc", prompt: "Qual é o único metal líquido à temperatura ambiente?", options: ["Mercúrio", "Chumbo", "Zinco", "Sódio"], explanation: "Antigamente usava-se nos termómetros; hoje evita-se por ser tóxico." },

  // 2.5
  { id: "c2.5.1", type: "mc", prompt: "Que elemento tem Z = 11?", options: ["Sódio", "Magnésio", "Néon", "Silício"], explanation: "O Na, com Z = 11, abre o período 3." },
  { id: "c2.5.2", type: "tf", prompt: "«S» é o símbolo do sódio", answer: false, explanation: "S é o enxofre; o sódio é Na." },

  // 3.1
  { id: "c3.1.1", type: "mc", prompt: "Na tabela periódica, as colunas chamam-se…", options: ["Grupos", "Períodos", "Linhas", "Níveis"], explanation: "Colunas = grupos; linhas = períodos." },
  { id: "c3.1.2", type: "mc", prompt: "Quantos grupos tem a tabela periódica?", options: ["18", "7", "8", "118"], explanation: "Do grupo 1 (esquerda) ao 18 (direita)." },
  { id: "c3.1.3", type: "mc", prompt: "Quantos períodos tem a tabela periódica?", options: ["7", "18", "8", "10"], explanation: "São as 7 linhas horizontais." },
  { id: "c3.1.4", type: "tf", prompt: "Os elementos do mesmo grupo têm propriedades parecidas", answer: true, explanation: "Por isso os grupos também se chamam famílias." },
  { id: "c3.1.5", type: "mc", prompt: "Em que período está o sódio (Na)?", options: ["3", "1", "2", "11"], explanation: "O Na abre a terceira linha. 11 é o seu Z, não o período." },
  { id: "c3.1.6", type: "mc", prompt: "Em que grupo está o oxigénio (O)?", options: ["16", "2", "8", "6"], explanation: "O seu Z é 8, mas está na coluna 16." },
  { id: "c3.1.7", type: "mc", prompt: "Que elemento está no grupo 1 e no período 4?", options: ["Potássio", "Sódio", "Cálcio", "Lítio"], explanation: "O K está logo abaixo do sódio." },
  { id: "c3.1.8", type: "tf", prompt: "O período de um elemento indica quantas camadas de eletrões tem", answer: true, explanation: "O Na está no período 3: tem 3 camadas." },

  // 3.2
  { id: "c3.2.1", type: "mc", prompt: "Como se chamam os metais do grupo 1?", options: ["Alcalinos", "Alcalinoterrosos", "Halogéneos", "Gases nobres"], explanation: "Li, Na, K… são metais alcalinos." },
  { id: "c3.2.2", type: "mc", prompt: "Como se chamam os metais do grupo 2?", options: ["Alcalinoterrosos", "Alcalinos", "Halogéneos", "Gases nobres"], explanation: "Be, Mg, Ca… são metais alcalinoterrosos." },
  { id: "c3.2.3", type: "tf", prompt: "O hidrogénio é um metal alcalino", answer: false, explanation: "Está no grupo 1, mas é um gás e não é um metal." },
  { id: "c3.2.4", type: "mc", prompt: "O que acontece se deitares um pedacinho de sódio na água?", options: ["Reage com força, borbulha e pode arder", "Não acontece nada", "Transforma-se em ouro", "A água congela"], explanation: "Os alcalinos são muito reativos. Não faças isto em casa!" },
  { id: "c3.2.5", type: "mc", prompt: "Qual destes NÃO é um metal alcalino?", options: ["Cálcio", "Lítio", "Sódio", "Potássio"], explanation: "O cálcio está no grupo 2: é alcalinoterroso." },
  { id: "c3.2.6", type: "mc", prompt: "Qual destes é um metal alcalinoterroso?", options: ["Magnésio", "Sódio", "Alumínio", "Potássio"], explanation: "O magnésio está no grupo 2." },
  { id: "c3.2.7", type: "tf", prompt: "Os metais alcalinos guardam-se em óleo para não reagirem com o ar", answer: true, explanation: "Reagem com o oxigénio e a humidade do ar." },
  { id: "c3.2.8", type: "mc", prompt: "O fogo de artifício de luz branca muito brilhante tem…", options: ["Magnésio", "Hélio", "Cloro", "Potássio"], explanation: "O magnésio arde com uma luz branca intensa." },

  // 3.3
  { id: "c3.3.1", type: "mc", prompt: "Como se chamam os elementos do grupo 17?", options: ["Halogéneos", "Gases nobres", "Alcalinos", "Alcalinoterrosos"], explanation: "F, Cl, Br e I são halogéneos." },
  { id: "c3.3.2", type: "mc", prompt: "Como se chamam os elementos do grupo 18?", options: ["Gases nobres", "Halogéneos", "Alcalinos", "Semimetais"], explanation: "He, Ne, Ar, Kr e Xe são gases nobres." },
  { id: "c3.3.3", type: "tf", prompt: "Os gases nobres quase não reagem com outros elementos", answer: true, explanation: "Por isso se chamam «nobres»: não se misturam com os outros." },
  { id: "c3.3.4", type: "mc", prompt: "Qual é o símbolo do iodo?", options: ["I", "Y", "Io", "Id"], explanation: "Só uma letra: I." },
  { id: "c3.3.5", type: "mc", prompt: "Que halogéneo é líquido à temperatura ambiente?", options: ["Bromo", "Cloro", "Flúor", "Iodo"], explanation: "F e Cl são gases, o Br é líquido e o I é sólido." },
  { id: "c3.3.6", type: "mc", prompt: "Qual é o símbolo do crípton?", options: ["Kr", "K", "Kp", "Cr"], explanation: "K é o potássio e Cr o crómio." },
  { id: "c3.3.7", type: "tf", prompt: "O sal iodado tem iodo, de que a glândula tiroide precisa", answer: true, explanation: "Por isso se junta iodo ao sal." },
  { id: "c3.3.8", type: "mc", prompt: "Qual destes NÃO é um gás nobre?", options: ["Cloro", "Néon", "Árgon", "Xénon"], explanation: "O cloro é um halogéneo (grupo 17)." },
  { id: "c3.3.9", type: "mc", prompt: "«Halogéneo» significa «formador de…»", options: ["Sais", "Gases", "Metais", "Água"], explanation: "Como o cloro, que forma o sal de cozinha com o sódio." },

  // 3.4
  { id: "c3.4.1", type: "mc", prompt: "Onde estão os metais na tabela periódica?", options: ["À esquerda e no centro", "À direita", "Só na primeira linha", "Só na última coluna"], explanation: "Os não metais estão à direita." },
  { id: "c3.4.2", type: "tf", prompt: "A maioria dos elementos são metais", answer: true, explanation: "Mais de três quartos da tabela são metais." },
  { id: "c3.4.3", type: "mc", prompt: "Qual destes é um semimetal?", options: ["Silício", "Sódio", "Enxofre", "Árgon"], explanation: "Os semimetais (como B e Si) ficam entre os metais e os não metais." },
  { id: "c3.4.4", type: "mc", prompt: "Que propriedade têm quase todos os metais?", options: ["Conduzem bem a eletricidade", "São gases", "São transparentes", "Partem-se como o vidro"], explanation: "Por isso os fios elétricos são de metal." },
  { id: "c3.4.5", type: "mc", prompt: "Qual destes é um gás à temperatura ambiente?", options: ["Azoto", "Carbono", "Enxofre", "Ferro"], explanation: "H, N, O, F, Cl e os gases nobres são gases." },
  { id: "c3.4.6", type: "mc", prompt: "Que dois elementos que estudas são líquidos à temperatura ambiente?", options: ["Mercúrio e bromo", "Água e azeite", "Ferro e cobre", "Oxigénio e azoto"], explanation: "A água e o azeite são líquidos, mas não são elementos." },
  { id: "c3.4.7", type: "tf", prompt: "O enxofre é um metal", answer: false, explanation: "É um não metal sólido de cor amarela." },
  { id: "c3.4.8", type: "mc", prompt: "Qual destes é um não metal?", options: ["Carbono", "Alumínio", "Cálcio", "Chumbo"], explanation: "Os outros são metais." },

  // 3.5
  { id: "c3.5.1", type: "mc", prompt: "Um elemento está no grupo 18. De certeza que é…", options: ["Um gás nobre", "Um metal", "Um halogéneo", "Um semimetal"], explanation: "O grupo 18 é o dos gases nobres." },
  { id: "c3.5.2", type: "tf", prompt: "O potássio e o sódio estão no mesmo grupo, por isso são parecidos", answer: true, explanation: "Os dois são metais alcalinos do grupo 1." },
];
