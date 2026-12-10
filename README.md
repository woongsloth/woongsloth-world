# woongsloth world

디자이너 포트폴리오의 첫 초안입니다. 빌드 없이 `index.html`을 브라우저로 열면 됩니다.

첫 화면은 세로로 반입니다. 둘 다 **같은 포트폴리오**이고, 보이는 방식만 다릅니다. 메뉴도 같습니다.

- about
- works
- news
- contact

- **왼쪽 simple** — 글자, 격자, 대비. 메뉴는 2×2 격자입니다. 마우스를 올리면 그 칸의 행과 열이 넓어지고, 벗어나면 다시 반반이 됩니다. 터치 화면은 반반을 유지합니다.
- **오른쪽 original** — 분홍이 주색인 게임 메뉴 창입니다. 항목은 위에서 아래로 쌓여 있고, 누르면 오른쪽 본문이 바뀝니다.

마우스를 한쪽에 올리면 그 칸이 넓어집니다. 좁은 화면에서는 위(simple)와 아래(original)로 쌓입니다.

## 실행

`index.html`을 더블클릭하거나, 브라우저로 끌어다 놓으면 됩니다.

폴더를 서버로 열고 싶다면:

```bash
python3 -m http.server 47321
```

그리고 브라우저에서 `http://127.0.0.1:47321` 을 엽니다.

## 파일

```
index.html          첫 화면
simple.html         2×2 메뉴 (about, works, news, contact)
original.html       게임 메뉴 창 + 본문 + 캐릭터 자리
favicon.svg
css/variables.css   색, 글꼴, 호버로 넓어지는 정도
css/fonts.css       글꼴 파일 연결
css/base.css        공통 리셋
css/landing.css     첫 화면 배치와 버튼
css/fx.css          original 배경 효과 (그라데이션, 원, 노이즈)
css/simple.css      simple 격자
css/original.css    게임 창, 메뉴 커서, 캐릭터의 숨쉬기
css/reach.css       손을 내미는 시간, 팔 위치, 어깨 축
css/grain.svg       배경 노이즈
js/effects.js       입자와 커서를 따라오는 빛
js/landing.js       original 버튼 글자가 커서를 살짝 따라감
js/reach.js         original 을 누르면 웅늘보가 손을 내민 뒤 페이지가 넘어감
js/original.js      메뉴를 누르면 오른쪽 본문이 바뀜
assets/character/   웅늘보 PNG (기본, 손 내민 완성, 몸, 팔)
fonts/              Fraunces, Outfit, Syne (SIL Open Font License)
```

한글은 웹폰트에 없어서 기기에 설치된 한글 글꼴로 보입니다.

## 색과 글꼴

`css/variables.css` 맨 위를 고칩니다.

- `--simple-bg`, `--simple-ink` — 왼쪽 배경과 글자
- `--fx-bg` — original 바탕
- `--fx-pink`, `--fx-pink-deep`, `--fx-pink-soft` — original 의 분홍. 랜딩 오른쪽과 original 페이지가 같이 바뀝니다.
- `--font-serif` — 첫 화면 제목 (Fraunces)
- `--font-display` — original 메뉴 (Syne)
- `--font-sans` — simple 메뉴와 본문 (Outfit)
- `--split-grow` — 첫 화면에서 마우스를 올렸을 때 그 칸이 얼마나 넓어지는지. `1`이면 변화 없음, 숫자가 클수록 더 넓어집니다.
- `--cell-grow` — simple 격자에서 올린 칸의 행과 열이 얼마나 넓어지는지. `1fr`이면 그대로, `1.94fr`이면 약 66%입니다. 숫자만 바꾸고 `fr`은 남기세요.
- `--split-duration` — 넓어지는 시간. 첫 화면과 simple 격자가 같이 씁니다.
- `--title-size` — 첫 화면 제목 크기

## 문구

- 사이트 제목: `index.html`의 `woongsloth` / `world` (두 번 있습니다. 왼쪽이 실제 제목, 오른쪽은 색만 다른 복사본이라 둘 다 같이 고치세요.)
- 첫 화면 버튼: `index.html`의 `simple`, `original`
- 메뉴 이름과 본문: `simple.html`, `original.html`. 항목을 더하거나 빼려면 두 파일을 같이 고치세요.
- 메일 주소는 `hello@email.com` 을 찾아 바꾸세요.

simple 에서 칸은 같은 페이지의 `#about` 같은 섹션으로 갑니다. original 에서 칸은 오른쪽 본문을 바꿉니다. 주소 뒤에 `#works` 를 붙이면 그 칸이 열립니다.

## 효과

오른쪽 분위기만 손볼 때:

- 그라데이션, 색 덩어리, 돌아가는 원, 필름 노이즈: `css/fx.css`
- 입자 개수(`DUST_MAX`, `BOKEH_MAX`), 속도(`SPEED`), 커서 빛이 따라오는 정도(`GLOW_EASE`): `js/effects.js` 맨 위
- 입자 색은 `js/effects.js`의 `colors` 배열입니다. 분홍 계열로 맞춰 두었습니다.
- 버튼 글자가 커서 쪽으로 끌리는 거리: `js/landing.js`의 `MAGNET_RADIUS`, `MAGNET_PULL`
- 메뉴 커서와 깜빡임: `css/original.css`의 `.cursor`, `@keyframes blip`
- 웅늘보가 손을 내미는 시간(`--reach-rise`, `--reach-arm`, `--reach-hold`, `--reach-exit`)과 팔 위치(`--arm-left`, `--arm-top`, `--arm-width`, `--arm-height`), 어깨 축(`--arm-origin-x`, `--arm-origin-y`): `css/reach.css` 맨 위
- 입자를 끄려면 `<canvas ... data-particles>` 에서 `data-particles` 를 지우거나, `effects.js` 연결을 빼세요.

움직임을 줄이도록 설정한 기기에서는 자동 애니메이션이 멈춥니다. 색은 그대로입니다.

## 웅늘보

그림은 `assets/character/` 에 있습니다.

- `woong-idle.png` — 기본 자세. 눈 뜨고 팔 내림
- `woong-reach-full.png` — 웃으며 손을 내민 완성 그림. 팔 위치를 맞출 때의 기준
- `woong-reach-body.png` — 같은 웃음, 내민 팔만 뺀 몸
- `woong-arm.png` — 내민 팔(발바닥과 소매)만

첫 화면에서 original 을 누르면 바로 넘어가지 않습니다. 웅늘보가 아래에서 기본 자세로 올라오고, 웃는 몸으로 바뀌며 팔이 어깨를 축으로 손을 내밉니다. 잠시 머문 뒤 손 쪽으로 다가가며 original 페이지로 갑니다. 그 사이에 화면을 다시 누르거나 키를 누르면 바로 넘어갑니다. 움직임을 줄인 기기에서는 완성 그림을 잠깐 보여 주고 넘어갑니다.

original 페이지의 캐릭터 창에는 기본 자세가 들어가 있고, 천천히 위아래로 움직입니다. 거리는 `css/original.css` 의 `--bob-distance` 입니다.

눈 깜빡임과 눈이 커서를 따라가는 움직임은 아직 없습니다. 더 잘게 나눌 때는 몸과 팔을 지금처럼 겹치면 됩니다.

## 브라우저

최신 Chrome, Edge, Safari, Firefox에서 보면 됩니다. 칸이 넓어지는 동작은 CSS `:has()` 를 씁니다.
