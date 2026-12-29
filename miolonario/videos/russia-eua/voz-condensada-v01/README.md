# Voz para a montagem

Texto autorizado: `../roteiro-condensado.md`. `texto.txt` contém apenas a fala, com o crédito escrito para pronúncia. Na imagem, usar **@wyllianx_z**.

Gemini `gemini-3.8-flash-tts`, Charon, português brasileiro, narração rápida e conversacional com pausas curtas. O WAV original mede 191,610 s. `final.wav` foi gerado diretamente dele com `ffmpeg -i original.wav -af atempo=1.21 -c:a pcm_s16le final.wav`.

**Montar com `final.wav`: 158,364667 s**, PCM mono 24 kHz. Para fechar em 160 s com a voz desde o início, restam 1,635 s para sustentar o encerramento.

`final.json` contém a transcrição automática dessa velocidade. O reconhecimento alcança o CTA e acompanha todos os blocos; confunde termos como “Rússia”, “OTAN”, “Seul” e a marca no CTA. Usar os tempos como referência e o roteiro como fonte da grafia. A verificação foi por transcrição e medição, sem revisão auditiva humana.
