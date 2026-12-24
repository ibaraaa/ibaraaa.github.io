((originals)=>{
const translations={
 "yuan": [
  [
   "유안",
   "긴 붉은 머리를 반묶음으로 올린 차분한 인상의 남성. 살짝 내리깐 은빛 눈과 목에서 어깨로 이어지는 문신이 눈에 띈다.",
   "크림슨 레드 · 긴 머리, 반묶음",
   "메탈릭 실버",
   "근육질에 넓은 어깨",
   "여러 개의 피어싱, 목과 어깨의 문신"
  ],
  [
   "His long crimson hair is tied half up. Beneath a calm expression, silver eyes look down. Tattoos run from his neck to his shoulders.",
   "Crimson red · Long, half up",
   "Metallic silver",
   "Muscular, broad shoulders",
   "Multiple piercings and tattoos on his neck and shoulders"
  ]
 ],
 "alru": [
  [
   "아르루",
   "윤기 나는 검은 머리 위로 커다란 늑대 귀가 아래로 늘어져 있다. 오른쪽 눈은 금색, 왼쪽 눈은 흰색이다. 머리칼에 하얀 깃털이 살짝 닿아 있다.",
   "검은색 · 매끈한 긴 생머리",
   "오른쪽 금색  왼쪽 흰색",
   "검은 늑대 귀와 꼬리",
   "하얀 깃털, 차분한 표정"
  ],
  [
   "Large wolf ears droop over sleek black hair. Her right eye is gold and her left is white. A white feather brushes her hair.",
   "Black · Long and sleek",
   "Right: gold  Left: white",
   "Black wolf ears and a wolf tail",
   "White feather, calm expression"
  ]
 ],
 "kate": [
  [
   "케이트",
   "연한 크림색 귀와 풍성한 꼬리를 지닌 시베리안 고양이 수인 청년. 부스스한 금발 사이로 나른한 호박색 눈이 보이고 입가에는 작은 송곳니가 비친다.",
   "시베리안 고양이 수인",
   "따뜻한 금발 · 폭신한 숏 레이어드 컷",
   "호박색 · 반쯤 감긴 눈",
   "크림색 귀와 큰 꼬리, 작은 송곳니와 금색 피어싱"
  ],
  [
   "A young Siberian cat boy with pale cream ears and a bushy tail. Tousled golden locks frame half-lidded amber eyes. Small fangs peek out when he smiles.",
   "Siberian cat boy",
   "Warm gold · Short, fluffy layers",
   "Amber · Half-lidded",
   "Cream ears, large tail, small fangs and gold piercings"
  ]
 ],
 "momo": [
  [
   "모모",
   "차분한 로즈 핑크색 머리를 뒤로 작게 말아 묶은 청년. 은근한 색기가 감도는 검은 눈과 귓가에 겹겹이 달린 은색 피어싱이 부드러운 인상에 날카로움을 더한다.",
   "인간 · 성인 남성",
   "뮤트 로즈 · 레이어드 컷, 작은 번",
   "짙은 검은색 · 날카롭게 반쯤 감긴 눈",
   "긴 앞머리, 여러 개의 은색 피어싱"
  ],
  [
   "He ties his dusty rose hair in a small bun at the back. His dark, sultry gaze and rows of silver piercings give a sharp edge to his gentle expression.",
   "Human · Adult man",
   "Dusty rose · Layered, small bun",
   "Deep black · Sharp, half-lidded",
   "Long bangs and multiple silver piercings"
  ]
 ],
 "ragna": [
  [
   "라그나",
   "묵직하게 휘어진 검은 양 뿔과 왼쪽 눈을 가린 안대가 특징인 남성. 드러난 오른쪽 눈은 금빛이다. 얼굴에서 목과 가슴까지 검은 봉합 자국이 이어진다.",
   "검은색 · 크게 말린 양 뿔",
   "오른쪽 금색  왼쪽 검은 안대",
   "검은색 · 긴 머리, 가운데 가르마",
   "얼굴과 목, 가슴의 검은 봉합 자국"
  ],
  [
   "Heavy black ram horns curl around his head. A patch covers his left eye, leaving the golden right eye visible. Black stitches trail from his face down his neck and chest.",
   "Black · Large, curled",
   "Right: gold  Left: black eyepatch",
   "Black · Long, center part",
   "Black stitches on the face, neck and chest"
  ]
 ],
 "sayo": [
  [
   "사요",
   "허리까지 내려오는 새까만 생머리와 무겁게 자른 앞머리, 반쯤 감긴 은회색 눈을 지닌 장신의 남성. 한쪽 뺨에서 턱을 지나 목까지 이어지는 트라이벌 문신이 강렬하다.",
   "칠흑색 · 긴 생머리, 두꺼운 풀뱅",
   "은회색 · 차분하게 내리깐 눈",
   "키가 크고 어깨가 넓은 근육질 체형",
   "뺨에서 목까지 이어지는 트라이벌 문신, 귀와 혀의 은색 피어싱"
  ],
  [
   "Tall and muscular, he has straight jet-black hair that falls to his waist. Blunt bangs frame half-lidded silver-gray eyes. A bold tribal tattoo crosses his jaw from one cheek to his neck.",
   "Jet black · Long, heavy blunt bangs",
   "Silver gray · Relaxed, half-lidded",
   "Tall, muscular and broad-shouldered",
   "Tribal tattoo from cheek to neck, silver ear and tongue piercings"
  ]
 ],
 "ryona": [
  [
   "료나",
   "긴 백금발 사이로 새까만 속머리가 비친다. 비대칭 앞머리 아래 나른한 은회색 눈과 잔잔한 미소가 어우러진다. 쇄골에서 어깨까지 검은 학 문신이 펼쳐져 있다.",
   "백금발과 검은색 · 긴 머리, 깊은 옆가르마",
   "은회색 · 차분하게 내리깐 눈",
   "잘록한 허리와 굴곡진 몸매",
   "쇄골과 어깨의 학 문신, 여러 개의 은색 피어싱과 뺨의 점"
  ],
  [
   "Jet black shows beneath her long platinum hair. Asymmetrical bangs frame silver-gray eyes and a soft smile. Silver piercings line her ears, and a black crane tattoo spans her collarbone and shoulder.",
   "Platinum blond over black · Long, deep side part",
   "Silver gray · Relaxed, half-lidded",
   "Curvy, narrow waist",
   "Crane tattoo, silver piercings and a beauty mark on her cheek"
  ]
 ],
 "yukino": [
  [
   "유키노",
   "윤기 나는 긴 흑발과 잿빛이 도는 보랏빛 아몬드형 눈을 지닌 여성. 왼쪽 눈 아래에 작은 점이 있고 왼쪽 목에서 어깨까지 뱀과 석산 문신이 이어진다.",
   "검은색 · 긴 생머리, 시스루뱅",
   "애시 라벤더",
   "흰 피부, 유연한 체형",
   "왼쪽 눈 밑의 점, 왼쪽 목과 어깨의 뱀과 석산 문신"
  ],
  [
   "Her long black hair has a soft sheen. A tiny beauty mark sits beneath her left almond-shaped lavender eye. A snake and red spider lilies wind from the left side of her neck to her shoulder.",
   "Black · Long and straight, wispy bangs",
   "Ash lavender",
   "Fair skin, lithe build",
   "Beauty mark under the left eye, snake and spider lily tattoo on the left side of her neck and shoulder"
  ]
 ],
 "chaolin": [
  [
   "차오린",
   "짧은 흰 머리의 윗부분을 작게 말아 묶고 긴 앞머리로 한쪽 눈을 가렸다. 청록색 머리띠와 붉은 장식 뿔, 검정과 금색의 중국풍 의상이 특징이다.",
   "흰색 · 짧은 머리, 반묶음 번, 한쪽 눈을 덮는 앞머리",
   "검은색",
   "붉게 휜 장식 뿔과 청록색 머리띠",
   "검정과 금색의 중국풍 옷, 노란 숄과 꽃 자수, 붉은 리본"
  ],
  [
   "She gathers the top of her short white hair into a tiny bun. Long bangs cover one eye. A turquoise headband and red decorative horns complement her black and gold Chinese outfit.",
   "White · Short, half-up bun, bangs over one eye",
   "Black",
   "Curved red decorative horns and turquoise headband",
   "Black and gold Chinese attire, yellow shawl, floral embroidery and red ribbon"
  ]
 ],
 "alvise": [
  [
   "알비제",
   "곧게 흘러내리는 긴 갈색 머리와 가늘게 내리깐 에메랄드빛 눈. 얼굴과 목에는 불규칙한 흉터가 남아 있고 귓가에는 은색 피어싱이 빛난다. 차분한 얼굴에 옅은 미소가 걸려 있다.",
   "짙은 갈색 · 긴 생머리, 깊은 옆가르마",
   "에메랄드 그린 · 가늘게 내리깐 눈",
   "키가 크고 늘씬한 체형",
   "얼굴과 목의 흉터, 은색 피어싱"
  ],
  [
   "Long straight brown hair frames lowered emerald eyes. Uneven scars mark the face and neck. Silver piercings catch the light above the hint of a smile.",
   "Dark brown · Long and straight, deep side part",
   "Emerald green · Narrow, half-lidded",
   "Tall and slender",
   "Scars on the face and neck, silver piercings"
  ]
 ],
 "vik": [
  [
   "비크",
   "긴 흑발을 목덜미에서 낮게 묶은 키 크고 어깨가 넓은 남성. 자연스레 갈라진 앞머리 사이로 가늘고 날카로운 검은 눈이 보인다. 손바닥부터 손목까지 기하학적인 문신이 이어진다.",
   "검은색 · 긴 머리, 낮은 포니테일",
   "짙은 검은색 · 가늘고 날카로운 눈",
   "장신에 넓은 어깨, 근육질 체형",
   "손바닥과 손목의 문신, 은반지"
  ],
  [
   "Tall and broad-shouldered, he wears his long black hair tied at the nape. His sharp dark eyes show through parted bangs. Geometric tattoos trace his palms and wrists alongside silver rings.",
   "Black · Long, low ponytail",
   "Dark · Narrow and sharp",
   "Tall, muscular and broad-shouldered",
   "Palm and wrist tattoos, silver rings"
  ]
 ],
 "shio": [
  [
   "시오",
   "투명할 만큼 흰 피부와 길게 흘러내리는 은백색 머리칼을 지닌 남성. 섬세한 지느러미 모양의 귀와 얼굴을 감싸는 옅은 베일, 조용히 눈을 감고 지은 미소가 신비로운 분위기를 자아낸다.",
   "은백색 · 긴 머리, 가운데 가르마",
   "감은 눈 · 잔잔한 미소",
   "키가 크고 늘씬한 체형",
   "반투명한 지느러미 귀, 흰색과 연한 푸른색의 베일"
  ],
  [
   "His skin is almost translucent beneath flowing silver-white hair. A pale veil frames his delicate fin-like ears. With his eyes closed, his quiet smile has an otherworldly beauty.",
   "Silver white · Long, center part",
   "Closed · Serene smile",
   "Tall and slender",
   "Translucent fin-like ears and a pale blue and white veil"
  ]
 ],
 "budou": [
  [
   "부도",
   "차분한 자두색 긴 머리에 옅은 금발이 얼굴선을 감싼다. 왕관처럼 땋은 머리와 곱슬거리는 옆머리가 한층 부드러운 인상을 준다. 옅은 꿀빛의 처진 눈과 눈가의 점이 특징이다.",
   "스모키 플럼 · 긴 머리, 왕관 모양의 땋은 머리",
   "연한 허니 골드 · 살짝 처진 눈",
   "작은 키와 가는 허리",
   "얼굴을 감싸는 애시 블론드, 말린 옆머리와 눈가의 점"
  ],
  [
   "Pale gold streaks frame her face against long plum hair. A braided crown and curled sidelocks soften her features. Her honey-colored eyes turn slightly down at the corners, with a beauty mark nearby.",
   "Smoky plum · Long, crown braid",
   "Pale honey gold · Slightly downturned",
   "Petite, narrow waist",
   "Ash-blond face-framing strands, curled sidelocks and a beauty mark near the eye"
  ]
 ],
 "neppia": [
  [
   "네피아",
   "긴 은백색 머리를 낮게 느슨히 묶고 앞머리를 쓸어 올렸다. 날카로운 금빛 눈과 자신감 어린 미소가 돋보인다. 왼쪽 눈썹에서 눈꼬리까지 가느다란 흉터가 이어진다.",
   "은백색 · 긴 머리, 낮은 포니테일",
   "금색 · 날카롭게 내리깐 눈",
   "키가 크고 어깨가 넓은 탄탄한 체형",
   "왼쪽 눈가의 흉터, 오른쪽 눈 밑의 점, 은색 피어싱과 체인"
  ],
  [
   "He wears his silver-white hair loosely tied low, with the front swept back. Sharp golden eyes and a confident smile draw attention to the fine scar from his left brow to the corner of his eye.",
   "Silver white · Long, low ponytail",
   "Gold · Sharp, half-lidded",
   "Tall, toned and broad-shouldered",
   "Scar by the left eye, beauty mark under the right eye, silver piercings and chains"
  ]
 ],
 "tetra": [
  [
   "테트라",
   "헝클어진 짧은 은백색 머리와 라임빛 눈을 지닌 청년. 피곤한 듯 반쯤 감긴 눈에는 가로로 긴 사각 동공이 보인다. 목에서 쇄골과 가슴까지 불규칙한 형광 무늬가 피부 아래로 은은하게 빛난다.",
   "은백색 · 짧고 헝클어진 레이어드 컷",
   "빛나는 라임 그린 · 가로로 긴 사각 동공, 반쯤 감긴 눈",
   "늘씬한 체형, 흰 피부",
   "목과 쇄골, 가슴의 발광 무늬, 흰 속눈썹과 옅은 다크서클"
  ],
  [
   "Tousled silver-white hair frames tired, half-lidded lime eyes with horizontal rectangular pupils. Irregular patterns glow faintly beneath his fair skin, from his neck across his collarbones and chest.",
   "Silver white · Short, tousled layers",
   "Luminous lime green · Horizontal rectangular pupils, half-lidded",
   "Slender, fair skin",
   "Glowing markings on the neck and chest, white lashes and faint shadows under the eyes"
  ]
 ],
 "melia": [
  [
   "멜리아",
   "무겁게 일자로 자른 앞머리와 높이 묶은 긴 흑발을 지닌 여성. 검은 눈 속의 흰 동심원과 목과 쇄골에 백자처럼 갈라진 금, 눈가와 가슴의 검은 장식이 기묘한 아름다움을 자아낸다.",
   "검은색 · 긴 포니테일, 두꺼운 일자 앞머리",
   "검은색 · 가느다란 흰 동심원, 인형 같은 눈",
   "흰 피부, 풍만한 몸매",
   "목과 쇄골의 균열, 오른쪽 눈 밑의 점과 눈물 무늬, 왼쪽 눈 밑의 역십자가, 가슴 장식"
  ],
  [
   "She wears her long black hair high with thick blunt bangs. White rings in her black eyes, porcelain cracks along her neck and collarbones, and dark ornaments give her an unsettling beauty.",
   "Black · Long, high ponytail, blunt bangs",
   "Black · Fine white rings, doll-like gaze",
   "Fair skin, full curves",
   "Cracks on neck and collarbones, beauty mark under right eye, teardrop markings, inverted cross under left eye and chest ornament"
  ]
 ],
 "luche": [
  [
   "루셰",
   "짙은 남색 긴 머리 사이로 선명한 코발트블루와 진홍색이 섞여 있다. 가늘게 땋아 반묶음으로 올린 머리와 사파이어빛 눈, 짧고 뾰족한 귀가 특징이다.",
   "미드나이트 블루 · 코발트블루와 진홍색 포인트, 땋은 반묶음",
   "사파이어 블루",
   "흰 피부, 늘씬한 체형",
   "짧고 뾰족한 귀, 작은 은귀걸이"
  ],
  [
   "Cobalt and crimson streaks brighten her long midnight-blue hair. Fine braids flow into a half-up style, revealing short pointed ears and sapphire eyes.",
   "Midnight blue · Cobalt and crimson streaks, braided half-up style",
   "Sapphire blue",
   "Fair skin, slender build",
   "Short pointed ears and small silver earrings"
  ]
 ],
 "misogi": [
  [
   "미소기",
   "검은색에서 코발트블루로 물드는 긴 머리를 반묶음으로 올린 장신의 남성. 푸른 무늬가 그려진 검은 옻칠 여우 가면이 얼굴을 가린다. 은비녀와 용담꽃, 용과 파도 문신이 특징이다.",
   "검은색에서 코발트블루 · 긴 머리, 반묶음 번",
   "검은 옻칠 여우 가면 · 얼굴 전체를 가리는 푸른 무늬의 가면",
   "장신에 넓은 어깨, 근육질 체형",
   "은비녀와 푸른 용담꽃, 은색 피어싱, 용과 용담꽃과 파도를 새긴 이레즈미"
  ],
  [
   "His long hair fades from black to cobalt, tied half up. A black lacquer fox mask with blue designs covers his face. A silver hairpin and gentians echo the dragon and waves in his tattoos.",
   "Black to cobalt blue · Long, half-up bun",
   "Black lacquer fox mask · Full face, blue patterns",
   "Tall, muscular and broad-shouldered",
   "Silver hairpin, blue gentians, silver piercings and Japanese tattoos of dragons, gentians and waves"
  ]
 ],
 "raki": [
  [
   "라키",
   "헝클어진 짧은 백금발에 땋아 묶은 포니테일, 호랑이 귀와 줄무늬 꼬리를 지닌 여성. 작고 동그란 눈썹과 갈색 눈, 날카로운 이가 특징이다. 허벅지에 봉합 자국이 남아 있다.",
   "백금발 · 헝클어진 짧은 머리, 땋은 포니테일",
   "갈색 · 작고 동그란 눈썹",
   "호랑이 귀와 줄무늬 꼬리, 날카로운 이와 허벅지의 봉합 자국",
   "짙은 녹색 운동복, 흰 소매 줄무늬, 반바지와 운동화"
  ],
  [
   "She has tousled platinum hair, a braided ponytail, tiger ears and a striped tail. Tiny round brows sit above brown eyes. She has sharp teeth and stitch marks on her thigh.",
   "Platinum blond · Tousled short hair, braided ponytail",
   "Brown · Small round brows",
   "Tiger ears, striped tail, sharp teeth and thigh stitches",
   "Dark green tracksuit with white sleeve stripes, shorts and sneakers"
  ]
 ],
 "yedie": [
  [
   "예디에",
   "검은 레이어드 헤어와 반쯤 감긴 회보라색 눈을 지닌 남성. 긴 검은 비단 베일이 코와 입을 덮고 있다. 나비 자수를 놓은 검은 한푸와 짙은 비취 장식이 특징이다.",
   "검은색 · 중간 길이의 섀기 레이어드 컷",
   "차분한 회보라색 · 가늘게 내리깐 눈",
   "장신에 유연한 체형, 넓은 어깨와 가는 허리",
   "코와 입을 가리는 얇은 검은 베일, 나비 자수, 검은 귀걸이와 짙은 비취"
  ],
  [
   "Layered black hair falls around his half-lidded violet-gray eyes. A long veil of black silk covers his nose and mouth. His black hanfu features embroidered butterflies and dark jade ornaments.",
   "Black · Medium, shaggy layers",
   "Muted violet gray · Narrow, half-lidded",
   "Tall and lithe, broad shoulders and narrow waist",
   "Sheer black face veil, butterfly embroidery, black earrings and dark jade"
  ]
 ],
 "hanayoi": [
  [
   "하나요이",
   "보랏빛이 감도는 흑발에 더스티 로즈색이 섞인 여우 신. 굵은 세 갈래 땋은 머리를 한쪽으로 늘어뜨렸다. 연분홍빛 눈과 입술 아래의 점, 석산을 수놓은 기모노가 특징이다.",
   "짙은 보랏빛 흑발 · 더스티 로즈 포인트, 굵게 땋은 옆머리",
   "연분홍색 · 가늘게 내리깐 눈, 긴 아래 속눈썹",
   "장신에 넓은 어깨와 두꺼운 가슴, 근육질 체형",
   "검은 여우 귀와 분홍색 꼬리 끝, 입술 아래의 점, 은 장식과 석산 자수"
  ],
  [
   "This fox deity wears purple-black hair streaked with dusty rose in a thick side braid. Pale pink eyes and a beauty mark below the lip stand out above a kimono embroidered with spider lilies.",
   "Purple black · Dusty rose streaks, thick side braid",
   "Pale pink · Half-lidded, long lower lashes",
   "Tall and muscular, broad shoulders and thick chest",
   "Black fox ears, pink tail tips, beauty mark under the lip, silver ornaments and spider lily embroidery"
  ]
 ],
 "vesper": [
  [
   "베스퍼",
   "긴 흑발과 구릿빛 피부, 다부진 체격을 지닌 스라소니 수인. 귀 안쪽에는 은빛 별과 연보라색 성운이 펼쳐져 있고 감은 한쪽 눈에서 뺨까지 긴 흉터가 이어진다. 두꺼운 검은 모피 코트 안에 잘 맞는 검은 정장을 입었다.",
   "검은색 · 긴 레이어드 컷, 가운데 가르마",
   "검은색 · 한쪽 눈을 감고 있으며 뺨까지 흉터가 이어짐",
   "키가 크고 다부진 근육질 체형, 구릿빛 피부",
   "별이 가득한 귀 안쪽, 짧은 검은 꼬리, 두꺼운 검은 모피와 검은 정장"
  ],
  [
   "A powerfully built lynx man with long black hair and dark skin. Silver stars and lavender nebulae fill his ears. A scar runs from one closed eye down his cheek. He wears a black fur coat over a tailored suit.",
   "Black · Long layers, center part",
   "Black · One eye closed, scar down the cheek",
   "Tall, heavily muscled, dark skin",
   "Starry inner ears, short black tail, heavy black fur coat and black suit"
  ]
 ]
};
const labels=[["全員","전체","All"],["未面会","미면회","Unvisited"],["面会済","면회 완료","Visited"],["お気に入り","즐겨찾기","Favorites"],["面会一覧","면회 명단","Visitors"],["ランダム受付","랜덤 접수","Random"],["作品分類","작품 분류","Collection"],["すべての作品","전체 작품","All collections"],["名前・特徴で検索","이름·특징 검색","Search names or traits"],["該当するカルテがありません。","일치하는 차트가 없어요.","No matching records."],["全員を表示","전체 보기","Show all"],["面会カルテ","면회 차트","Visitor chart"],["押印する","도장 찍기","Stamp"],["詳細カルテ","상세 차트","Details"],["プロンプトを見る","프롬프트 보기","View prompt"],["プロンプト","프롬프트","Prompt"],["受付番号","접수 번호","No."],["前のカルテ","이전 차트","Previous chart"],["次のカルテ","다음 차트","Next chart"],["面会記録","면회 기록","Visit log"],["次の方を呼ぶ","다음 사람 부르기","Call next"],["別のイラスト","다른 일러스트","Next artwork"],["全文をコピー","전체 복사","Copy prompt"],["プロフィール","프로필","Profile"],["コピーしました","복사했어요","Copied"],["選択した文字を長押ししてコピーしてください","선택한 텍스트를 길게 눌러 복사해 주세요.","Press and hold the selected text to copy."],["服装あり","의상 포함","With outfit"],["服装なし","의상 제외","Without outfit"],["閉じる","닫기","Close"],["毛髪","머리","Hair"],["瞳","눈","Eyes"],["仮面","가면","Mask"],["HAIR","머리","Hair"],["EYES","눈","Eyes"],["MASK","가면","Mask"],["BUILD","체형","Build"],["DETAILS","특징","Details"],["FEATURE","특징","Features"],["OUTFIT","의상","Outfit"],["SPECIES","종족","Species"],["HORNS","뿔","Horns"],["APPEARANCE PROMPT","외형 프롬프트","Appearance prompt"],["VISITOR CHECK-IN","면회 접수","CHECK-IN"],["MEDICAL RECORD","진료 기록","MEDICAL RECORD"]];
let language='ja';
try{language=localStorage.visitorLanguage||'ja'}catch{}
if(!['ja','ko','en'].includes(language))language='ja';
const cast=originals.map(c=>({...c}));
const names=['ja','ko','en'];
const ui=new Map(labels.map(row=>[row[0],row]));
const pattern=new RegExp(labels.map(row=>row[0]).filter(s=>!/^[A-Z]+$/.test(s)).sort((a,b)=>b.length-a.length).join('|'),'g');
const t=s=>ui.get(s)?.[names.indexOf(language)]||s;
const tr=s=>language==='ja'?s:s.replace(pattern,t);
function localize(){
 document.documentElement.lang=language;
 document.querySelector('#close').ariaLabel=t('閉じる');
 cast.forEach((c,i)=>{
  const src=originals[i], [ko,en]=translations[c.slug], english=src.en[0]+src.en.slice(1).toLowerCase();
  const localized=language==='ko'?ko.slice(1):language==='en'?en:null;
  c.jp=language==='ja'?src.jp:language==='ko'?ko[0]:english;
  c.en=language==='en'?src.jp:src.en;
  c.ko=ko[0];
  c.intro=localized?localized[0]:src.intro;
  c.facts=src.facts.map(([k,v],j)=>[k,localized?localized[j+1]:v]);
  c.search=[src.search,src.jp,src.en,src.reading,src.intro,...src.facts.flat(),...ko,...en].join(' ');
 });
}
function switcher(){
 return '<div class="languages" role="group" aria-label="Language">'+['日本語','한국어','English'].map((name,i)=>'<button type="button" lang="'+names[i]+'" data-language="'+names[i]+'" aria-pressed="'+(language===names[i])+'">'+name+'</button>').join('')+'</div>'
}
let reopen;
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-language]');if(!b||language===b.dataset.language)return;
 const offset=scrollY,ms=modal.scrollTop,detail=!!document.querySelector('.chartX');
 language=b.dataset.language;
 try{localStorage.visitorLanguage=language}catch{}
 localize();
 if(detail)ward(cast[current]);else reception();
 if(modal.open&&reopen){reopen();modal.scrollTop=ms}
 window.scrollTo(0,offset);
 (modal.open?modal:el).querySelector('[data-language="'+language+'"]')?.focus({preventScroll:true});
});
localize();
const langStyle=document.createElement('style');
langStyle.textContent=`
.languages{display:flex;gap:2px;background:#fff9fc;border:2px solid #25182f;border-radius:40px;box-shadow:1px 2px #25182f;padding:3px;align-items:center;width:max-content}
body.poison .languages button,body.poison dialog .languages button{white-space:nowrap;background:none;border:none;box-shadow:none;margin:0;padding:8px 13px;line-height:1.3;border-radius:28px;color:#25182f;font:bold 14px system-ui,sans-serif}
body.poison .languages button[aria-pressed=true]{background:#25182f;color:#79ffdb}
dialog .languages{margin:0 0 18px}
html:not(:lang(ja)) .ward :is(button,h2,.passName,.deskHead h2,.wbar b,.traits b,.tally),html:not(:lang(ja)) dialog :is(h3,button,dt){font-family:system-ui,sans-serif;font-weight:800;letter-spacing:0}
html:lang(ko) .ward,html:lang(ko) dialog{word-break:keep-all}
html:lang(en) .wname h2,html:lang(en) .passName{font-family:Pop,system-ui,sans-serif;font-weight:400}
html:not(:lang(ja)) .traits b{min-width:46px}
html:not(:lang(ja)) .deskHead small{letter-spacing:.03em}
html:not(:lang(ja)) .toolsV>div{flex-wrap:wrap}
html:not(:lang(ja)) .passName small{letter-spacing:.03em}
@media(max-width:680px){
body.poison .languages button,body.poison dialog .languages button{font-size:12px;padding:8px 7px}
.ward .wlogo{flex-wrap:wrap;row-gap:8px}
html:not(:lang(ja)) .deskHead .rx{width:26%}
html:not(:lang(ja)) .deskHead h2{font-size:19px}
html:not(:lang(ja)) .ward .toolsV button{font-size:11px;padding:9px 4px}
html:not(:lang(ja)) .ward .tally{font-size:10px}
html:not(:lang(ja)) .ward .wfoot{gap:7px}
html:not(:lang(ja)) #groupV{font-size:12px}
html:not(:lang(ja)) .ward #seal{font-size:11px}
html:not(:lang(ja)) .ward .wbar b{font-size:14px}
html:not(:lang(ja)) .ward .wbar span{font-size:9px;letter-spacing:0}
}
@media(max-width:365px){.ward .wlogo svg{display:none}.ward .toolsV>div{display:grid;grid-template-columns:1fr 1fr}}
`;
document.head.append(langStyle);
const $=s=>document.querySelector(s),on=(s,f)=>$(s).onclick=f,modal=$('dialog'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
const anim=(el,frames,time=460)=>el.animate(frames,{duration:reduce.matches?0:time,easing:'cubic-bezier(.2,.75,.2,1)'});
function show(html,full=false){modal.classList.toggle('full',full);$('#content').innerHTML=(full?'':switcher())+tr(html);if(!modal.open)modal.showModal();modal.scrollTop=0;anim($('#content'),[{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],320)}
function gallery(n){let c=cast[current],imgs=c.gallery||[{src:c.image}];show('<img src="'+imgs[n].src.split('?')[0]+'" alt="'+c.jp+'">'+(imgs.length>1?'<button id="more">別のイラスト　'+(n+1)+' / '+imgs.length+'</button>':''),true);if(imgs.length>1)on('#more',()=>gallery((n+1)%imgs.length))}
function promptView(n=0){reopen=()=>promptView(n);let c=cast[current],variants=c.promptVariants||[{text:c.prompt}],v=variants[n];show('<h3>'+c.jp+'</h3><div class="tabs">'+(variants.length>1?variants.map((x,i)=>'<button aria-pressed="'+(i===n)+'">'+x.label+'</button>').join(''):'<small>APPEARANCE PROMPT</small>')+'</div><pre tabindex="0"></pre><button class="solid" id="copy">全文をコピー</button>　<button id="back">プロフィール</button><div role="status" id="status"></div>');$('pre').textContent=v.text;document.querySelectorAll('.tabs button').forEach((b,i)=>b.onclick=()=>promptView(i));on('#back',profile);on('#copy',async()=>{let status=$('#status');try{await navigator.clipboard.writeText(v.text);status.textContent=t('コピーしました')}catch{let sel=getSelection();sel.selectAllChildren($('pre'));status.textContent=document.execCommand('copy')?t('コピーしました'):t('選択した文字を長押ししてコピーしてください')}})}
function profile(){reopen=profile;let c=cast[current];show('<h3>'+c.jp+'</h3><small>'+c.en+'　'+(language==='ja'?(c.reading||c.ko||''):'')+'</small><p>'+c.intro+'</p><button class="solid" id="view">プロンプトを見る</button><dl>'+c.facts.map(([k,v])=>'<dt>'+t(k)+'</dt><dd>'+v+'</dd>').join('')+'</dl>');on('#view',()=>promptView())}
on('#close',()=>modal.close());
modal.onclick=e=>{if(e.target===modal)modal.close()};
history.scrollRestoration='manual';
const el=$('#world'),pad=i=>String(i+1).padStart(2,'0');
let current=0,visited=[],fav=new Set();
try{visited=JSON.parse(localStorage.pinkVisits||'[]');fav=new Set(JSON.parse(localStorage.ibaraLikes||'[]'))}catch{}
function persist(){try{localStorage.pinkVisits=JSON.stringify(visited)}catch{}}
function choose(i){current=(i+cast.length)%cast.length;ward(cast[current])}
function bind(){on('#infoX',profile);on('#copyX',()=>promptView());on('#photoX',()=>gallery(0));on('#prevX',()=>choose(current-1));on('#nextX',()=>choose(current+1));on('#likeX',()=>{let k=cast[current].slug;fav.has(k)?fav.delete(k):fav.add(k);try{localStorage.ibaraLikes=JSON.stringify([...fav])}catch{}$('#likeX').textContent=fav.has(k)?'♥':'♡'})}
 const bunny=`<svg viewBox="0 0 90 90" width="74" stroke="#24172f" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="white"><path d="M20 40C-3 3 21-12 36 31L54 31C65-11 94 4 71 40C102 95-10 96 20 40Z"/><path fill="#ff65ad" d="M28 41L23 25Q45 15 67 25L62 41Z"/><path stroke="white" d="M40 31H50M45 26V36"/><path d="M27 52l8 8m0-8-8 8M55 52l8 8m0-8-8 8M42 62q3 4 6 0"/><path stroke="#ff85ba" d="M21 65h7m34 0h7"/></svg>`;
const medicine=`<svg class="rx" aria-hidden="true" viewBox="0 0 300 105" fill="none" stroke="#25182f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
<defs>
<g id="cap"><rect width="40" height="19" rx="9.5" fill="#fff"/><path d="M20 0H10a9.5 9.5 0 0 0 0 19h10Z" fill="currentColor"/><path d="M7 5h6" stroke="white" stroke-width="2"/></g>
<g id="tab"><circle r="11" fill="currentColor"/><path d="M-6 6 6-6" stroke-width="2"/></g>
</defs>
<g transform="translate(12 12) rotate(-18 32 40)">
<path d="M17 16h37v9q13 4 13 15v35q0 10-10 10H13Q3 85 3 75V40q0-10 14-15Z" fill="#b3fff1" stroke="white" stroke-width="5"/>
<rect x="10" y="2" width="51" height="18" rx="5" fill="#ff7bba" stroke="white"/>
<path d="M19 7v8m8-8v8m8-8v8m8-8v8m8-8v8" stroke-width="2"/>
<path d="M4 38h62v36H4Z" fill="#fff"/>
<path d="M36 68 22 55c-8-11 7-18 14-8 8-10 22-3 14 8Z" fill="#ff65aa"/>
<path d="M36 51v10m-5-5h10" stroke="white"/>
</g>
<path d="M72 52h23l8-9 7 10h16l6-25 9 53 9-65 11 53 8-18h13q9-20 19 0h31" stroke="#ff81bc" stroke-width="3" class="trace"/>
<g class="floatingRx"><use href="#cap" transform="translate(82 23) rotate(-26)" color="#ff61ac"/><use href="#tab" x="108" y="79" color="#77ffda"/><use href="#cap" transform="translate(172 66) rotate(22)" color="#79ffdb"/><use href="#tab" x="191" y="18" color="#ff7dbb"/></g>
<g transform="translate(222 8) rotate(15 30 44)"><rect width="61" height="88" rx="8" stroke="white" fill="#a1c6df"/>
<path d="M30 1v86M1 30h59M1 58h59" stroke-dasharray="3 4" stroke-width="1.5"/>
<use href="#tab" x="15" y="15" color="#ff7dbb"/><use href="#tab" x="46" y="15" color="white"/>
<use href="#tab" x="15" y="44" color="white"/><circle cx="46" cy="44" r="10" fill="#25182f" stroke="#fff" stroke-dasharray="3 4"/>
<use href="#tab" x="15" y="73" color="#ff7dbb"/><use href="#tab" x="46" y="73" color="white"/></g>
</svg>`;
function scatter(x,y,count=8){
 if(reduce.matches)return;
 const layer=modal.open?modal:document.body;
 for(let i=0;i<count;i++){
 const bit=document.createElement('i'),a=i*6.283/count+Math.random()*.4,r=48+Math.random()*56;
 bit.className='dose d'+i%4;bit.setAttribute('aria-hidden','true');
 bit.style.left=x+'px';bit.style.top=y+'px';layer.append(bit);
 const dx=Math.cos(a)*r,dy=Math.sin(a)*r;
 bit.animate([{transform:'scale(.2)'},{transform:'translate('+dx*.7+'px,'+(dy*.7-22)+'px) rotate(90deg)',offset:.43,opacity:1},{transform:'translate('+dx+'px,'+(dy+18)+'px) rotate(230deg) scale(.55)',opacity:0}],{duration:550+Math.random()*200,easing:'ease-out'}).onfinish=()=>bit.remove()
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const r=b.getBoundingClientRect();
 scatter(e.detail?e.clientX:r.left+r.width/2,e.detail?e.clientY:r.top+r.height/2,b.id==='seal'||b.id==='drawVisit'?14:7);
},true)
function dispense(action){
 if(reduce.matches)return action();
 const shell=document.createElement('div');
 shell.className='splitRx';shell.setAttribute('aria-hidden','true');shell.innerHTML='<i></i><b></b>';
 document.body.append(shell);
 setTimeout(()=>{shell.remove();if($('#drawVisit')||$('#call')){action();scatter(innerWidth*.5,innerHeight*.43,14)}},520)
}

const qp=new URLSearchParams(location.search);
for(const k of ['classic','soft','mode'])qp.delete(k);
if(qp.has('file')===false && cast.some(c=>'#'+c.slug===location.hash))qp.set('file',location.hash.slice(1));
if(location.hash==="#uchiyoso")qp.set("group","uchiyoso");
history.replaceState(history.state,'',location.pathname+(qp.size?'?'+qp:''));
let group=qp.get("group")||"";
let term='',segment=0,position=0,origin=-1;
const segments=['全員','未面会','面会済','♥ お気に入り'];
function travel(from,to){
 if(!from||!to||reduce.matches)return;
 const a=from.lastBox||from.getBoundingClientRect(),b=to.getBoundingClientRect();
 if(!a.width||!b.width||a.bottom<0||b.bottom<0||a.top>innerHeight||b.top>innerHeight)return;
 const sprite=from.cloneNode();sprite.alt='';sprite.style.cssText='position:fixed;z-index:99;pointer-events:none;object-fit:cover;object-position:top;box-shadow:0 0 0 3px white,0 8px 24px #43183333';
 document.body.append(sprite);
 const rect=r=>({top:r.top+'px',left:r.left+'px',width:r.width+'px',height:r.height+'px'});
 anim(sprite,[rect(a),rect(b)],390).finished.then(()=>sprite.remove())
}
function reception(back=false){
 document.title=t("面会一覧");
 document.body.classList.add('poison');
 const previous=el.querySelector('#photoX img');if(previous)previous.lastBox=previous.getBoundingClientRect();
 el.innerHTML=tr(`<div class="ward lobby">
 <div class="wlogo">${bunny}${switcher()}<button id="drawVisit">ランダム受付</button></div>
 <div class="ledger"><div class="deskHead"><div><small>VISITOR CHECK-IN</small><h2>面会一覧</h2></div>${medicine}<div class="tally">面会済 <b>${String(visited.length).padStart(2,'0')}</b> / ${cast.length}<div><i style="width:${100*visited.length/cast.length}%"></i></div></div></div>
 <div class="toolsV"><div>${segments.map((s,i)=>'<button aria-pressed="'+(segment===i)+'">'+s+'</button>').join('')}</div><select id="groupV" aria-label="作品分類"><option value="">すべての作品</option><option value="original">OC</option><option value="uchiyoso">OUR WORLD</option></select><input type="search" id="queryV" placeholder="名前・特徴で検索" aria-label="名前・特徴で検索"></div>
 <div id="roster"></div></div></div>`);
 const search=$('#queryV'),grid=$('#roster'),tabs=[...el.querySelectorAll('.toolsV button')];
 search.value=term;
 const selector=$('#groupV');selector.value=group;
 selector.onchange=()=>{group=selector.value;const url=new URL(location.href);if(group)url.searchParams.set('group',group);else url.searchParams.delete('group');history.replaceState(history.state,'',url);fill()};
 function fill(){
 const q=term.toLowerCase().trim();
 grid.innerHTML=tr(cast.map((c,i)=>{
 let v=visited.includes(i),liked=fav.has(c.slug);
 if(group&&(c.section||"original")!==group)return "";
 if(![true,!v,v,liked][segment]||![c.jp,c.en,c.ko,c.search,c.intro,c.reading].join(' ').toLowerCase().includes(q))return '';
 return `<button class="passV" data-v="${i}" aria-label="${c.jp} ${t("面会カルテ")}${v?' 面会済':''}"><div class="passTop"><b>✚ No. ${pad(i)}</b><i></i></div><div class="passImg"><img src="${c.image}" alt="">${v?'<em>面会済</em>':''}${liked?'<strong>♥</strong>':''}</div><div class="passName"><small>${c.en}</small>${c.jp}<span aria-hidden="true" class="miniRx"></span></div></button>`
 }).join('')||'<div class="emptyV">該当するカルテがありません。<button>全員を表示</button></div>');
 }
 search.oninput=()=>{term=search.value;fill()};
 tabs.forEach((b,i)=>b.onclick=()=>{segment=i;tabs.forEach(t=>t.setAttribute('aria-pressed',t===b));fill()});
 grid.onclick=e=>{const card=e.target.closest('[data-v]');if(card)openVisit(+card.dataset.v);else if(e.target.closest('.emptyV button')){term=search.value='';selector.value='';selector.onchange();tabs[0].click()}};
 on('#drawVisit',()=>{const pool=cast.map((c,i)=>i).filter(i=>!visited.includes(i));dispense(()=>openVisit(pool.length?pool[Math.floor(Math.random()*pool.length)]:Math.floor(Math.random()*cast.length)))});
 fill();
 const card=grid.querySelector('[data-v="'+origin+'"]');
 if(back){window.scrollTo(0,position);card?.focus({preventScroll:true});if(previous&&card&&origin===current)travel(previous,card.querySelector('img'))}
 else{window.scrollTo(0,0);if(!reduce.matches)grid.querySelectorAll('.passV').forEach((b,i)=>b.animate([{transform:'translateY(18px) rotate(-2deg)'},{transform:'none'}],{duration:320,delay:Math.min(i,9)*28,fill:'backwards'}))}
}
function openVisit(i){
 position=scrollY;origin=i;
 const u=new URL(location.href);u.searchParams.set('file',cast[i].slug);u.hash='';
 history.pushState({visit:true},'',u);choose(i);
}
function routeVisit(){
 if(modal.open)modal.close();
 const n=cast.findIndex(c=>c.slug===new URLSearchParams(location.search).get('file'));
 if(n<0)reception(true);else choose(n)
}
function leaveVisit(){
 if(history.state?.visit)return history.back();
 const u=new URL(location.href);u.searchParams.delete('file');u.hash='';history.replaceState(null,'',u);reception(true)
}
function ward(c){
 document.title=c.jp+"｜"+t("面会カルテ");
 const src=el.querySelector('[data-v="'+current+'"] img');
 if(src)src.lastBox=src.getBoundingClientRect();
 const url=new URL(location.href);url.searchParams.set('file',c.slug);url.hash='';history.replaceState(history.state,'',url);
 
 document.body.classList.add('poison');
 const done=visited.includes(current),id=pad(current),traits=['HAIR','EYES'].map(k=>c.facts.find(x=>x[0]===k)||c.facts.find(x=>x[0]==='MASK'));

 el.innerHTML=tr(`<div class="ward">
 <div class="wlogo">${bunny}${switcher()}<button id="allX">← 面会一覧</button></div>
 <div class="chartX">
 <div class="wbar"><b>✚　面会カルテ</b><span>MEDICAL RECORD</span><button id="likeX" aria-label="お気に入り">${fav.has(c.slug)?'♥':'♡'}</button></div>
 <div class="wbody"><button id="photoX"><img src="${c.image}" alt="${c.jp}"><span>＋</span></button>
 <div class="winfo"><div class="wname"><small>${c.en}</small><h2 class="${c.jp.length>4?'longJP':''}">${c.jp}</h2></div>
 <div class="traits">${traits.filter(Boolean).map(([k,v])=>'<div><b>'+({HAIR:'毛髪',EYES:'瞳',MASK:'仮面'}[k])+'</b><span>'+(/^(右：|Right:|오른쪽 )/.test(v)?v.replace('  ','<br>'):v.split(/  | · /)[0])+'</span></div>').join('')}</div>
 <div class="wtag"><div><i></i>No. ${id}</div><span class="plaster" aria-hidden="true"></span><button id="seal" class="${done?'done':''}">${done?'面会済':'押印する'}</button></div></div>
 <div class="wbtn"><button id="infoX">詳細カルテ　↗</button><button id="copyX">プロンプト　↗</button></div></div>
 <div class="wfoot"><div class="pulse"><small>受付番号</small><b>${id}</b><svg viewBox="0 0 145 44" fill="none" stroke="currentColor" stroke-width="3"><path d="M0 24h22l6-7 6 7h14l5 12 8-33 9 39 8-18h12q9-18 18 0h37"/></svg></div>
 <button id="call">ランダム受付</button><div class="wpg"><button id="prevX" aria-label="前のカルテ">←</button><span>面会済　${visited.length} / 22</span><button id="nextX" aria-label="次のカルテ">→</button></div></div>
 </div></div>`);
 $('#allX').focus({preventScroll:true});
 window.scrollTo(0,0);
 bind();on('#allX',leaveVisit);
 travel(src,$('#photoX img'));
 on('#call',()=>{let pool=cast.map((_,i)=>i).filter(i=>i!==current&&!visited.includes(i));dispense(()=>choose(pool.length?pool[Math.floor(Math.random()*pool.length)]:current+1))});
 on('#seal',()=>{if(!visited.includes(current))visited.push(current);persist();let b=$('#seal');b.classList.add('done');b.textContent=t('面会済');$('.wpg span').textContent=t('面会済')+'　'+visited.length+' / 22';anim(b,[{transform:'scale(1.5)'},{transform:'scale(.85)'},{transform:'none'}]);reopen=()=>{show('<h3>面会記録　'+id+'</h3><small>'+c.en+'　／　'+c.jp+'</small><p>'+c.intro+'</p><button id="again" class="solid">次の方を呼ぶ</button>');on('#again',()=>{modal.close();$('#call').click()})};reopen()});
 anim($('.wbody'),[{transform:'translateX(10px) rotate(1deg)'},{transform:'none'}],310)
}
document.addEventListener('keydown',e=>{
 if(modal.open||e.repeat||!$('#allX'))return;
 if(e.key==='Escape')leaveVisit();
 if(e.key==='ArrowLeft')choose(current-1);
 if(e.key==='ArrowRight')choose(current+1)
});
window.onpopstate=routeVisit;
if(qp.has('file'))routeVisit();else reception()

})(cast);
