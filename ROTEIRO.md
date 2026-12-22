# PISA realista: roteiro

**Conceito em uma frase:** loja antiga escreve o nome na calçada, em pedra portuguesa. A PISA é a loja cujo nome foi feito para ser pisado, e a página é uma caminhada vista de cima, um chão por tênis.

**Objetivo e CTA:** apresentar os cinco tênis e levar a pessoa a ver um tênis por dentro e escolher o tamanho ("Ver tênis", "Escolher tamanho", "Pôr na sacola"). Loja fictícia, sem pagamento.

**O mundo do tema:** pedra portuguesa, asfalto, quadra pintada, granilite, terra vermelha, piso de caquinho, tinta de rua, meio-fio, sola molhada.

**Fio condutor:** o par visto de cima, andando. A rolagem dá os passos: um pé avança enquanto o outro apoia. Quando o chão muda, o pé que desce já é o do próximo tênis.

**O que vem do Pisa original:** os cinco modelos, as instruções de uma linha, os preços, o "Pise aqui" e a sacola.
**O que muda:** 3D pastel vira fotografia; letras de espuma viram pedra; passarela vertical de perfil vira caminhada vista de cima; vitrine vira meio-fio.
**O que veio do Vespera:** só o nível de acabamento e o uso de recortes fotográficos sobre um ambiente que muda. Ficam de fora luz de janela, horas do dia, arara e letras que mudam de peso.

## Identidade

| Nome | Hex | Papel |
|---|---|---|
| Calcário | `#D6D8D6` | cinza claro e frio da pedra; fundo de painéis e texto sobre foto escura |
| Basalto | `#23282B` | texto e botões |
| Faixa | `#F2C230` | tinta de rua: só a ação principal e o foco |
| Quadra | `#2F6B57` | chão do Salta |
| Terra | `#9A4A2C` | chão do Sobe |
| Caquinho | `#8E3426` | chão do Fica |

- **Tipo:** uma família só, Sofia Sans. Extra Condensed 800-900 para os nomes pintados no chão, esticados como letreiro de pista; Sofia Sans 400-600 para ler.
- **Texto sobre foto:** nunca solto. Nome grande é tinta no chão; o resto fica numa placa lisa cor de calcário.
- **Voz:** imperativa, curta, seca, com humor.
- **Trocado na revisão contra o genérico:** estúdio com fundo infinito e tênis flutuando, clichê de página de tênis, virou chão de verdade visto de cima.

## Linguagem de movimento
Gesto-base: o passo. O pé sobe (cresce, a sombra se afasta e desfoca), avança, desce seco.
1. Caminhada ligada à rolagem.
2. Pegada molhada que escurece a pedra e seca.
3. Nome pintado no chão, que passa por baixo dos pés.
4. Portas de enrolar que sobem, emperram no joelho e dão tranco.
5. Na vitrine, o par apontado levanta o calcanhar.

Nunca se movem: textos de leitura, preços e botões.

**Tecnologia visual:** fotografia gerada por IA, recortes em WebP e canvas 2D. Sem 3D em tempo real.
**Momentos-assinatura:** a caminhada com troca de chão; a pegada molhada na pedra.
**Som:** nenhum.

## Seções
1. **Calçada (hero).** O nome PISA em pedra preta na calçada branca, visto de cima, com o par do Corre parado diante do nome, como quem olha para os próprios pés. Rolar dá o primeiro passo, por cima das letras.
```
+------------------------------+
| Pisa                Sacola 0 |
|  ##  # ### ###               |
|  ##  # ##  # #  <- pedra     |
|  #   # ### # # (par em cima) |
| [Tênis para cada chão. Ver]  |
+------------------------------+
```
2. **Caminhada (seção central, pinada, cinco chãos).** O par no centro, o chão corre por baixo, o nome pintado passa. Placa com instrução, preço, "Ver tênis".
```
+------------------------------+
|        C O R R E  (tinta)    |
|            | |               |
|           (E) (D)            |
| +-placa-----------+          |
| |Corra até... 890 |          |
+-+-----------------+----------+
```
3. **Rosto não usa tênis.** Fachada de cinco portas de enrolar, com a frase pintada atravessando todas. As portas sobem uma a uma e emperram no joelho: "Rosto não" some no rolo e sobra "usa tênis." em cima dos pés. A rolagem dá a ordem; peso, tranco e balanço são da física da porta. A legenda de cada porta adivinha a pessoa só pelos pés ("Perdeu a hora.", "Ainda não desceu."). No celular é uma porta só, que cai e sobe com outra frase e outra cena.
```
+-----+------+------+-----+-------+
|=====|= usa tênis. ======|=======|  <- portas verdes, paradas no joelho
|_____|______|______|_____|_______|
| pés | pés  | pés  | pés |  pés  |
+-Perdeu a hora.------------------+  <- soleira, com "Ver o Corre"
```
4. **Pise aqui.** Calçada seca. Cada clique deixa uma pegada molhada, que seca em segundos. Escolha de sola.
5. **Meio-fio (vitrine).** Os cinco de perfil sobre o meio-fio. Cada um leva à tela dele.
```
+------------------------------+
| Agora você.                  |
|  __/   __/   __/   __/  __/  |
|==============================|  <- meio-fio
| Corre  Salta Arrasta Sobe Fica
+------------------------------+
```
6. **Rodapé.** A calçada com o nome, agora escura, depois da chuva.

## Tela de cada tênis (`tenis.html?m=corre`)
1. **Por dentro.** O tênis de lado, no chão dele em perspectiva, com o nome pintado no piso. Rolar separa as quatro peças (cabedal, palmilha, entressola, solado), cada uma com uma linha de texto, e depois monta de novo.
2. **É assim que ele assina.** Visto de cima: o tênis pisa, vira a sola para a câmera, vai embora e deixa a marca sobre a linha.
3. **Meça seu pé.** O par entre dois riscos de giz que mudam com o tamanho escolhido. "Pôr na sacola".
4. **O próximo chão.** O nome e o par do tênis seguinte, inteiro clicável.

## Interface fixa
Nome, link "Tênis" e sacola. Sem barra de progresso: o chão diz onde a pessoa está.

## Celular, acessibilidade e desempenho
- Celular: chão em pé, par maior, placa embaixo na largura toda.
- Movimento reduzido: caminhada vira cinco blocos estáticos.
- Teclado em tudo; no "Pise aqui", Enter pisa.
- WebP em dois tamanhos, carregamento tardio fora da primeira tela.

## Restrições
Marca e preços fictícios. Nenhum logo, listra ou modelo de marca real. Imagens geradas por IA, avisado no rodapé.
