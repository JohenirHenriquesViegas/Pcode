# Aprendizados

1. O primeiro snapshot podia sair vazio enquanto o navegador decodificava todas as pranchas. A espera assíncrona antes de registrar a timeline também ocasionou timeout no check 0.10.15. Registrar a timeline de imediato, antecipar fontes e imagens do gancho e desenhar ao carregar os recursos resolveu as amostras de 0 e 0,033 s. Confirmar sempre no próprio MP4.
2. A transcrição confundiu nomes e expressões rápidas. Separar texto editorial e índices da fala em `fala.py` permitiu corrigir grafia e substituir só a frase do armistício. A comparação das amostras confirmou que a alteração ficou restrita à janela de 59,65 até 63,40 s.
3. O mapa de Ormuz mostrou o casco invadindo terra firme no primeiro enquadramento. A miniatura foi reduzida, deslocada para o mar e perdeu a bandeira brasileira nessa cena. Conferido em 80,54 e 81,3 s. Tratar a embarcação como ilustração, sem escala de navegação.
