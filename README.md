# 모서리10 · Moseori10

한글 한 글자와 영문 두 글자의 폭이 같은 10×10 픽셀 글꼴입니다.

![한글, 영문, 숫자, 코드와 이모지](previews/Moseori10-dark-20px.png)

## v0.0.2 다운로드

[전체 패키지](https://github.com/timfr09/moseori-font/blob/v0.0.2/releases/v0.0.2/Moseori10-v0.0.2.zip?raw=true) · [웹폰트만](https://github.com/timfr09/moseori-font/blob/v0.0.2/releases/v0.0.2/Moseori10-Web-v0.0.2.zip?raw=true) · [릴리즈 노트](https://github.com/timfr09/moseori-font/releases/tag/v0.0.2)

이번 버전에서는 꽃, 볼륨의 륨, 흄 등 [한글 45자](CHANGELOG.md)를 다듬었습니다.

## 글꼴 선택

| 설치 이름 | 파일 | 구성 |
| --- | --- | --- |
| 모서리10 | [Moseori10.ttf](fonts/Moseori10.ttf) | 현대 한글 11,172자, 낱자, 영문, 숫자, 기호 |
| 모서리10 이모지 | [Moseori10-Emoji.ttf](fonts/Moseori10-Emoji.ttf) | 본문판 전체와 컬러 이모지 3,953종 |

TTF 파일을 열어 설치한 뒤 앱에서 글꼴을 선택하세요. 영문 환경에서는 Moseori10 또는 Moseori10 Emoji로 표시됩니다.

10px에서 한글 한 글자는 10px, 영문과 숫자, ASCII 공백은 각각 5px입니다. [예제 코드](examples/width.mjs)의 물불과 ABCD가 같은 폭을 차지합니다. 10px 정수 배율과 기본 자간을 권장합니다.

## 웹에서 사용하기

[web](web) 폴더를 사이트에 복사하고 HTML의 `<head>`에 `<link rel="stylesheet" href="./web/moseori.css">`를 넣으세요. 웹폰트 전용 ZIP을 받았다면 압축을 푼 폴더 이름을 `web`으로 맞추면 됩니다. [사용 예제](web/index.html)도 함께 제공합니다.

```css
pre, code {
  font-family: "Moseori10 Emoji", "Moseori10", monospace;
  font-size: 10px;
  line-height: 16px;
  letter-spacing: 0;
}
```

## 읽어 보기

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="previews/Radio-dark-20px.png">
  <img src="previews/Radio-light-20px.png" alt="꽃집에서 보내는 심야 라디오">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="previews/Code-dark-20px.png">
  <img src="previews/Code-light-20px.png" alt="한글 주석이 있는 JavaScript 코드">
</picture>

| 원문 | 밝은 배경 10px | 어두운 배경 10px |
| --- | --- | --- |
| [라디오](examples/radio.txt) | [한낮](previews/Radio-light-10px.png) | [심야](previews/Radio-dark-10px.png) |
| [짧은 소설](examples/story.txt) | [밝게](previews/Story-light-10px.png) | [어둡게](previews/Story-dark-10px.png) |
| [채팅](examples/chat.txt) | [밝게](previews/Chat-light-10px.png) | [어둡게](previews/Chat-dark-10px.png) |
| [JavaScript](examples/width.mjs) | [밝게](previews/Code-light-10px.png) | [어둡게](previews/Code-dark-10px.png) |

이모지 수에는 피부색과 결합 시퀀스가 포함됩니다. 앱의 COLR/CPAL과 문자 결합 지원에 따라 색상, 국기, 일부 이모지가 다르게 표시될 수 있습니다. 작은 국기는 식별을 위해 단순화했습니다.

## 이모지 제작 과정

모서리10 이모지는 Google의 Noto Color Emoji를 기반으로 제작했습니다. 먼저 이미지 처리 알고리즘으로 원본을 10×10 픽셀 격자에 맞춰 자동 변환했습니다. 이후 AI를 활용해 이모지를 하나씩 살펴보며, 10px에서도 뜻이 잘 전달되고 시각적 균형이 맞도록 픽셀을 여러 차례 다듬었습니다.

10px에서 형태가 모호한 이모지는 핵심 특징을 살려 새로 그렸습니다. 예를 들어 망치는 손잡이를 곧게 세우고, 눈·귀·입을 가린 원숭이는 팔의 위치와 색으로 동작을 구분했습니다.

## 라이선스

두 글꼴은 [SIL Open Font License 1.1](OFL.txt)로 배포합니다. 상업용 프로젝트에도 사용할 수 있습니다. 글꼴 자체만 따로 판매할 수 없으며 재배포할 때는 저작권 표시와 라이선스를 함께 제공하세요. 수정한 글꼴에도 같은 라이선스가 적용됩니다. 글꼴로 만든 문서와 이미지에는 OFL을 적용할 의무가 없습니다.

모서리10 이모지에는 Noto Color Emoji에서 파생된 부분이 있습니다. [저작권 및 출처](NOTICE.txt)와 [Unicode 고지](Unicode.txt)를 참고하세요.
