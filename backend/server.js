const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { GoogleGenAI } = require('@google/genai');

const app = express();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.use(cors());
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ limit: '20mb', extended: true }));

// =====================
// ROTA POSTS
// =====================
app.post('/api/generate', async (req, res) => {

  const { negocio, produto, conteMais, tom, rede, objetivo, tipoPost, cores } = req.body;

  const prompt = `
    Você é um especialista em copywriting para redes sociais.
    
    Crie 3 variações de post para as seguintes informações:
    - Negócio: ${negocio}
    - Produto/Serviço: ${produto}
    - Informações adicionais: ${conteMais || 'nenhuma'}
    - Tom de voz: ${tom}
    - Rede social: ${rede}
    - Objetivo: ${objetivo}
    - Tipo de post: ${tipoPost}
    - Cores desejadas: ${cores ? `- Cores desejadas: ${cores}` : ''}
    
    Regras:
    - Cada post deve ser diferente dos outros
    - Use linguagem adequada para ${rede}
    - Tom ${tom}
    - Objetivo: ${objetivo}
    - Inclua emojis quando apropriado
    - Termine com um CTA (chamada para ação)
    
    Para cada post, gere também 3 tags que descrevem o estilo do texto.
    Exemplos de tags: persuasivo, formal, atraente, afetivo, urgente, inspirador, direto, emocional, informativo, descontraído, criativo, profissional.
    
    Responda EXATAMENTE neste formato, sem texto extra:
    POST1:
    [texto do primeiro post]
    TAGS1: [tag1], [tag2], [tag3]
    
    POST2:
    [texto do segundo post]
    TAGS2: [tag1], [tag2], [tag3]
    
    POST3:
    [texto do terceiro post]
    TAGS3: [tag1], [tag2], [tag3]
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const text = response.text;

    const bloco1 = text.split('POST2:')[0].replace('POST1:', '').trim();
    const bloco2 = text.split('POST2:')[1].split('POST3:')[0].trim();
    const bloco3 = text.split('POST3:')[1].trim();

    const extrairPostETags = (bloco) => {
      const partes = bloco.split(/TAGS\d:/);
      const post = partes[0].trim();
      const tags = partes[1] ? partes[1].trim().split(',').map(t => t.trim()) : [];
      return { post, tags };
    };

    const p1 = extrairPostETags(bloco1);
    const p2 = extrairPostETags(bloco2);
    const p3 = extrairPostETags(bloco3);

    res.json({
      sucesso: true,
      posts: [p1.post, p2.post, p3.post],
      tags: [p1.tags, p2.tags, p3.tags]
    });

  } catch (erro) {
    console.log('Erro ao chamar a IA:', erro.message);
    res.status(500).json({ sucesso: false, mensagem: 'Erro ao gerar posts. Tenta de novo.' });
  }
});

// =====================
// ROTA PROMPTS DE IMAGEM
// =====================
app.post('/api/generate-image-prompt', async (req, res) => {

  const { negocio, produto, conteMais, rede, estilo, cores } = req.body;

  const prompt = `
    Você é um especialista em criação de prompts para geradores de imagem com IA (Midjourney, DALL-E, Stable Diffusion).
    
    Crie 2 prompts de imagem para post de ${rede} com as seguintes informações:
    - Negócio: ${negocio}
    - Produto/Serviço: ${produto}
    - Informações adicionais: ${conteMais || 'nenhuma'}
    - Estilo visual: ${estilo}
    - Cores desejadas: ${cores ? `- Cores desejadas: ${cores}` : ''}
    
    REGRAS IMPORTANTES:
    - Use {chaves} para indicar partes que o usuário deve personalizar
    - Exemplos de variáveis: {cor predominante}, {texto do post}, {nome do negócio}, {horário de funcionamento}
    - Cada prompt deve ter entre 3 e 6 variáveis
    - O prompt deve ser detalhado e profissional
    - Escreva em português
    
    Para cada prompt, gere também 3 tags que descrevem o estilo visual.
    Exemplos de tags: moderno, minimalista, vibrante, elegante, chamativo, cinematográfico, clean, colorido, sério, criativo.
    
    Responda EXATAMENTE neste formato, sem texto extra:
    PROMPT1:
    [texto do primeiro prompt com {variáveis}]
    TAGS1: [tag1], [tag2], [tag3]
    
    PROMPT2:
    [texto do segundo prompt com {variáveis}]
    TAGS2: [tag1], [tag2], [tag3]
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const text = response.text;

    const bloco1 = text.split('PROMPT2:')[0].replace('PROMPT1:', '').trim();
    const bloco2 = text.split('PROMPT2:')[1].trim();

    const extrairPromptETags = (bloco) => {
      const partes = bloco.split(/TAGS\d:/);
      const promptTexto = partes[0].trim();
      const tags = partes[1] ? partes[1].trim().split(',').map(t => t.trim()) : [];
      return { promptTexto, tags };
    };

    const p1 = extrairPromptETags(bloco1);
    const p2 = extrairPromptETags(bloco2);

    res.json({
      sucesso: true,
      prompts: [p1.promptTexto, p2.promptTexto],
      tags: [p1.tags, p2.tags]
    });

  } catch (erro) {
    console.log('Erro ao gerar prompt de imagem:', erro.message);
    res.status(500).json({ sucesso: false, mensagem: 'Erro ao gerar prompts. Tenta de novo.' });
  }
});

// =====================
// ROTA ROTEIROS
// =====================
app.post('/api/generate-roteiro', async (req, res) => {

  const { negocio, produto, conteMais, objetivo, duracao, tipo, cores } = req.body;

  const instrucaoTipo = tipo === 'completo'
    ? `Crie um roteiro COMPLETO com:
       - GANCHO (primeiros 3 segundos — frase que prende atenção)
       - DESENVOLVIMENTO (conteúdo principal com deixas de fala naturais)
       - LEGENDA SUGERIDA (texto para colocar na descrição do post)
       - CTA FINAL (chamada para ação falada e visual)`
    : `Crie apenas a ESTRUTURA com:
       - GANCHO (ideia do gancho em 1 frase)
       - MEIO (tópicos principais a abordar)
       - CTA (chamada para ação sugerida)`;

  const prompt = `
    Você é um especialista em roteiros para Reels e vídeos curtos do Instagram.
    
    Crie um roteiro para as seguintes informações:
    - Negócio: ${negocio}
    - Produto/Serviço: ${produto}
    - Informações adicionais: ${conteMais || 'nenhuma'}
    - Objetivo: ${objetivo}
    - Duração: ${duracao}
    - Cores desejadas: ${cores ? `- Cores desejadas: ${cores}` : ''}
    
    ${instrucaoTipo}
    
    Regras:
    - Linguagem natural e conversacional
    - Adequado para vídeo de ${duracao}
    - Tom adequado para Instagram/Reels
    - Inclua indicações de cena quando relevante [entre colchetes]
    
    Após o roteiro, gere 3 tags que descrevem o estilo do roteiro.
    Exemplos de tags: dinâmico, emocional, direto, informativo, persuasivo, criativo, urgente, inspirador.
    
    Responda EXATAMENTE neste formato:
    ROTEIRO:
    [texto do roteiro]
    TAGS: [tag1], [tag2], [tag3]
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const text = response.text;

    const partes = text.split('TAGS:');
    const roteiro = partes[0].replace('ROTEIRO:', '').trim();
    const tags = partes[1] ? partes[1].trim().split(',').map(t => t.trim()) : [];

    res.json({
      sucesso: true,
      roteiro,
      tags
    });

  } catch (erro) {
    console.log('Erro ao gerar roteiro:', erro.message);
    res.status(500).json({ sucesso: false, mensagem: 'Erro ao gerar roteiro. Tenta de novo.' });
  }
});

// =====================
// ROTA SUGESTÃO
// =====================
app.post('/api/sugestao', async (req, res) => {
  const { textoAtual, sugestao, tipo } = req.body;

  const instrucao = tipo === 'post'
    ? 'Você é um especialista em copywriting para redes sociais.'
    : tipo === 'imagem'
    ? 'Você é um especialista em criação de prompts para geradores de imagem com IA.'
    : 'Você é um especialista em roteiros para vídeos curtos do Instagram.';

  const prompt = `
    ${instrucao}
    
    Aqui está o conteúdo original:
    "${textoAtual}"
    
    O usuário quer a seguinte alteração:
    "${sugestao}"
    
    Reescreva o conteúdo aplicando exatamente a alteração pedida.
    Mantenha o estilo e formato original, apenas aplique a mudança solicitada.
    Responda APENAS com o novo texto, sem explicações, sem aspas, sem introdução.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    res.json({
      sucesso: true,
      novoTexto: response.text.trim()
    });

  } catch (erro) {
    console.log('Erro ao aplicar sugestão:', erro.message);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao aplicar sugestão. Tenta de novo.'
    });
  }
});
// Rota para analisar imagem
app.post('/api/analisar-imagem', async (req, res) => {
  const { imagemBase64, imagemTipo, objetivo, conteMais } = req.body;

  const instrucaoObjetivo = objetivo === 'post'
    ? 'um post para rede social'
    : objetivo === 'prompt-imagem'
    ? 'um prompt de imagem para gerador de IA'
    : 'um roteiro de vídeo curto';

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        {
          parts: [
            {
              inlineData: {
                mimeType: imagemTipo,
                data: imagemBase64
              }
            },
            {
              text: `Analise esta imagem detalhadamente e crie um template de ${instrucaoObjetivo} baseado nela.

Informações adicionais do usuário: ${conteMais || 'nenhuma'}

Instruções:
1. Descreva os elementos visuais principais da imagem
2. Identifique cores, estilo, tom e composição
3. Crie um template completo para ${instrucaoObjetivo} inspirado nesta imagem
4. Use {chaves} para indicar partes que o usuário deve personalizar com suas próprias informações
5. Exemplos de variáveis: {nome do negócio}, {produto}, {cor principal}, {slogan}, {CTA}

Responda diretamente com o template, começando com uma breve descrição da imagem entre colchetes [Descrição: ...] e depois o template completo com as {variáveis}.`
            }
          ]
        }
      ]
    });

    res.json({
      sucesso: true,
      analise: response.text.trim()
    });

  } catch (erro) {
    console.log('Erro ao analisar imagem:', erro.message);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao analisar imagem. Tenta de novo.'
    });
  }
});

// Rota para executar ideia
app.post('/api/executar-ideia', async (req, res) => {
  const { prompt } = req.body;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    res.json({
      sucesso: true,
      template: response.text.trim()
    });

  } catch (erro) {
    console.log('Erro ao executar ideia:', erro.message);
    res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao executar ideia. Tenta de novo.'
    });
  }
});

app.listen(3000, () => {
  console.log('Servidor rodando em http://localhost:3000');
});