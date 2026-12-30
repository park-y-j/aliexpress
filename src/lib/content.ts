export type Category = "전자" | "생활" | "패션" | "주방";

export type Product = {
  id: string;
  name: string;
  category: Category;
  blurb: string;
  check: string;
  image: string;
  href: string;
  badge: string;
  stars: string;
};

export const products: Product[] = [
  {
    id: "earbuds",
    name: "무선 이어폰",
    category: "전자",
    blurb: "케이스 크기, 지연, 마이크 후기를 같이 봅니다.",
    check: "배터리·호환",
    image: "/products/earbuds.jpg",
    href: "https://www.aliexpress.com/w/wholesale-wireless-earbuds.html",
    badge: "-40%",
    stars: "4.8",
  },
  {
    id: "lamp",
    name: "LED 스탠드",
    category: "생활",
    blurb: "색온도와 전원 규격을 국내 콘센트에 맞는지 확인합니다.",
    check: "전압·플러그",
    image: "/products/lamp.jpg",
    href: "https://www.aliexpress.com/w/wholesale-led-desk-lamp.html",
    badge: "-35%",
    stars: "4.7",
  },
  {
    id: "bag",
    name: "크로스백",
    category: "패션",
    blurb: "실제 크기와 소재는 후기 사진과 비교합니다.",
    check: "실측·소재",
    image: "/products/bag.jpg",
    href: "https://www.aliexpress.com/w/wholesale-crossbody-bag.html",
    badge: "-50%",
    stars: "4.8",
  },
  {
    id: "kitchen",
    name: "주방 스패출러",
    category: "주방",
    blurb: "내열 온도와 식기세척기 가능 여부를 옵션에서 봅니다.",
    check: "내열·재질",
    image: "/products/kitchen.jpg",
    href: "https://www.aliexpress.com/w/wholesale-silicone-spatula.html",
    badge: "-25%",
    stars: "4.9",
  },
];

export const categories: Array<"전체" | Category> = ["전체", "전자", "생활", "패션", "주방"];

export type ShelfItem = {
  id: string;
  name: string;
  note: string;
  price: string;
  orders: string;
  stars: string;
  image: string;
  href: string;
};

export const discoveries: ShelfItem[] = [
  {
    id: "turner",
    name: "블루투스 페이지 터너",
    note: "전자책·영상 넘기기",
    price: "₩6,750",
    orders: "5,000+",
    stars: "4.4",
    image: "/picks/turner.webp",
    href: "https://ko.aliexpress.com/item/1005012285261618.html",
  },
  {
    id: "calendar",
    name: "2027 말 달력",
    note: "12개월, 스티커 포함",
    price: "₩1,501",
    orders: "52",
    stars: "5.0",
    image: "/picks/calendar.webp",
    href: "https://ko.aliexpress.com/item/1005013037199810.html",
  },
  {
    id: "sheep",
    name: "새해 양 장식",
    note: "차·책상용 6개",
    price: "₩1,501",
    orders: "440",
    stars: "4.8",
    image: "/picks/sheep.webp",
    href: "https://ko.aliexpress.com/item/1005013411802604.html",
  },
  {
    id: "keyring",
    name: "양 키링",
    note: "가방 고리",
    price: "₩1,501",
    orders: "42",
    stars: "5.0",
    image: "/picks/keyring.webp",
    href: "https://ko.aliexpress.com/item/1005013728514233.html",
  },
];

export const bestsellers: ShelfItem[] = [
  {
    id: "rope",
    name: "파라코드 로프",
    note: "4mm, 길이 선택",
    price: "₩1,194",
    orders: "10만+",
    stars: "4.7",
    image: "/picks/rope.webp",
    href: "https://ko.aliexpress.com/item/1005007241936616.html",
  },
  {
    id: "trimmer",
    name: "T9 이발기",
    note: "수염·코털 키트",
    price: "₩2,460",
    orders: "5만+",
    stars: "4.9",
    image: "/picks/trimmer.webp",
    href: "https://ko.aliexpress.com/item/1005012014138037.html",
  },
  {
    id: "led",
    name: "LED 스트립",
    note: "리모컨 포함",
    price: "₩3,400",
    orders: "5만+",
    stars: "4.9",
    image: "/picks/led.webp",
    href: "https://ko.aliexpress.com/item/1005007010635226.html",
  },
  {
    id: "wrench",
    name: "16종 렌치",
    note: "가정·자동차 수리",
    price: "₩1,250",
    orders: "1만+",
    stars: "4.6",
    image: "/picks/wrench.webp",
    href: "https://ko.aliexpress.com/item/1005012425207063.html",
  },
];

export type GuideSlug = "discount" | "shipping" | "return" | "refund" | "jikgu" | "products";

export type Block =
  | { type: "p"; text: string }
  | { type: "steps"; items: { title: string; body: string }[] }
  | { type: "notes"; items: string[] }
  | { type: "table"; caption: string; headers: string[]; rows: string[][] };

export type Guide = {
  slug: GuideSlug;
  title: string;
  nav: string;
  short: string;
  lead: string;
  blocks: Block[];
};

export const guides: Guide[] = [
  {
    slug: "discount",
    title: "할인",
    nav: "할인",
    short: "쿠폰·코드·최종가를 결제 전에 확인하는 순서",
    lead: "상품에 그어진 낮은 가격만 보면 안 됩니다. 장바구니에 넣은 다음, 결제 화면의 마지막 금액을 보세요. 이 페이지는 쿠폰을 주지 않고, 그 금액을 어디서 확인하는지만 알려 줍니다.",
    blocks: [
      {
        type: "steps",
        items: [
          {
            title: "상품 쿠폰과 스토어 쿠폰을 구분",
            body: "상품 페이지의 쿠폰은 그 상품 또는 그 스토어에만 붙는 경우가 많습니다. 장바구니에서 다른 상품과 섞이면 적용 여부가 달라집니다.",
          },
          {
            title: "할인코드는 결제 화면에서",
            body: "코드가 있으면 주문 요약의 할인코드 칸에 넣고 적용 금액을 확인합니다. 최소 금액, 기간, 배송 국가가 안 맞으면 거절됩니다.",
          },
          {
            title: "배송비까지 더한 금액을 비교",
            body: "상품 가격만 싼 판매자가 배송비 때문에 더 비싸지는 일이 흔합니다. Choice, 일반 배송, 유료 특송을 같은 주소로 비교합니다.",
          },
        ],
      },
      {
        type: "notes",
        items: [
          "제휴 링크로 들어가도 알리익스프레스의 쿠폰 조건 자체가 바뀌지는 않습니다.",
          "코인, 앱 전용가, 첫 주문 할인은 계정과 기기에 따라 다르게 보입니다.",
          "가격은 수시로 바뀝니다. 이 사이트의 상품 안내는 실시간 특가가 아닙니다.",
        ],
      },
    ],
  },
  {
    slug: "shipping",
    title: "배송",
    nav: "배송",
    short: "방식별 확인 포인트와 추적, 통관 전 체크",
    lead: "배송 기간은 상품마다 다릅니다. 판매자 페이지에 적힌 예상 도착일을 우선하고, 아래 표는 그 숫자를 읽는 기준입니다. 며칠이라고 단정하지 않습니다.",
    blocks: [
      {
        type: "table",
        caption: "배송 방식을 볼 때",
        headers: ["방식", "먼저 볼 것", "주의"],
        rows: [
          ["Choice·알리 물류", "도착 예정일, 무료배송 조건", "조건 금액에 못 미치면 배송비가 붙을 수 있음"],
          ["판매자 직접 발송", "발송 예정일과 추적 제공 여부", "추적이 늦게 갱신되는 구간이 있음"],
          ["현지·인근 창고", "재고 위치와 국내 배송 문구", "해당 옵션 재고에만 적용"],
        ],
      },
      {
        type: "steps",
        items: [
          {
            title: "주문 직후",
            body: "결제 완료와 판매자 준비 중은 다른 상태입니다. 발송 전이면 주문 상세의 발송 기한을 확인합니다.",
          },
          {
            title: "운송 중",
            body: "추적 번호는 주문 상세에서 엽니다. 번호가 생겨도 국제 구간 업데이트가 며칠 비는 경우가 있습니다.",
          },
          {
            title: "통관",
            body: "관세·부가세는 품목, 금액, 당시 정책에 따라 달라집니다. 결제 화면과 알림의 관부가세 안내를 기준으로 하고, 이 사이트의 숫자를 세금 기준으로 쓰지 마세요.",
          },
        ],
      },
    ],
  },
  {
    slug: "return",
    title: "반품",
    nav: "반품",
    short: "불량과 단순 변심을 나누고 증거를 남기는 방법",
    lead: "반품 가능 여부는 상품 페이지의 반품 문구와 주문 보호 기간을 함께 봅니다. 보호 기간이 지나면 신청 자체가 닫힐 수 있습니다.",
    blocks: [
      {
        type: "steps",
        items: [
          {
            title: "수령 직후 상태 기록",
            body: "박스, 상품, 배송 라벨을 밝게 찍습니다. 수량 부족, 파손, 다른 상품은 개봉 장면이 있으면 분쟁에 도움이 됩니다.",
          },
          {
            title: "판매자에게 먼저 메시지",
            body: "주문 안 메시지에 사진과 원하는 해결(재발송, 부분 환불, 반품)을 적습니다. 대화가 기록으로 남습니다.",
          },
          {
            title: "반품 버튼을 누르기 전에 비용 확인",
            body: "누가 반품 운임을 내는지는 사유와 상품 정책에 따라 다릅니다. 단순 변심은 구매자 부담인 경우가 많습니다.",
          },
        ],
      },
      {
        type: "notes",
        items: [
          "위생·맞춤 상품은 반품이 제한될 수 있습니다. 주문 전 상품 설명의 예외를 읽습니다.",
          "무료 수거가 없으면 반품 배송비는 구매자 부담인 경우가 많습니다. 승인 후 주문 상세의 반품 바코드를 운송장에 적고 번호를 등록합니다.",
          "반품 운송장을 올리지 않으면 절차가 멈춥니다.",
          "이 사이트는 반품을 대신 접수하지 않습니다. 신청은 알리익스프레스 주문에서 합니다.",
        ],
      },
    ],
  },
  {
    slug: "refund",
    title: "환불",
    nav: "환불",
    short: "분쟁 이후 돈이 돌아오는 경로와 걸리는 시간",
    lead: "환불은 상품을 돌려보내는 반품과 이어질 수도 있고, 반품 없이 합의될 수도 있습니다. 돈은 보통 결제에 쓴 수단으로 돌아갑니다.",
    blocks: [
      {
        type: "steps",
        items: [
          {
            title: "전액인지 부분 환불인지 확인",
            body: "판매자가 부분 환불을 제안하면 금액을 수락하기 전에 상품을 계속 가질지 결정합니다. 수락 후에는 번복이 어려울 수 있습니다.",
          },
          {
            title: "분쟁이 열리면 기한 안에 답변",
            body: "자료를 더 내라고 했는데 놓치면 불리해집니다. 주문 번호, 사진, 대화 내용을 한곳에 모아 둡니다.",
          },
          {
            title: "승인 이후 입금 대기",
            body: "승인 직후 카드·간편결제 반영은 결제사 영업일이 더 걸릴 수 있습니다. 알리 주문 상태가 환불 완료여도 명세서에는 늦게 보일 수 있습니다.",
          },
        ],
      },
      {
        type: "notes",
        items: [
          "쿠폰과 코인은 환불 시 복원되지 않는 조건이 있습니다.",
          "반품 없이 부분 환불을 제안받으면, 수락 전에 상품을 계속 가질지 정합니다. 수락 후 번복은 어려울 수 있습니다.",
          "배송비만 따로 남은 금액을 최종 환불액과 비교합니다.",
          "환불 계좌를 이 사이트에 남기지 마세요. 계정이 필요한 작업은 알리익스프레스에서 직접 합니다.",
        ],
      },
    ],
  },
  {
    slug: "jikgu",
    title: "직구안내",
    nav: "직구안내",
    short: "주문 전에 주소, 결제, 보호 기간을 맞추는 흐름",
    lead: "직구는 해외 판매자에게 직접 주문하는 구매입니다. 회원 가입은 알리익스프레스에서 하고, 이 페이지는 가입을 받거나 계정을 만들지 않습니다.",
    blocks: [
      {
        type: "steps",
        items: [
          {
            title: "상품 페이지에서 옵션을 고정",
            body: "색, 사이즈, 플러그, 배송 방법을 고른 뒤 가격이 바뀌는지 다시 봅니다. 옵션마다 재고와 출고지가 다릅니다.",
          },
          {
            title: "한국 주소와 연락처",
            body: "수령인, 전화, 우편번호, 상세 주소를 배송사가 읽을 수 있게 적습니다. 통관에 개인통관고유부호가 필요하면 결제·배송 단계에서 알리 안내에 따릅니다.",
          },
          {
            title: "결제와 보호 기간",
            body: "해외 결제 가능 카드인지 확인하고, 주문 보호가 언제까지인지 주문 상세에 적힌 날짜를 기억합니다. 그 안에 수령 확인과 문제 접수를 합니다.",
          },
        ],
      },
      {
        type: "notes",
        items: [
          "전기 제품은 전압, KC 필요 여부, 충전기 규격을 따로 확인합니다.",
          "무기, 일부 의약품, 목록통관 배제 품목은 판매 페이지가 열려도 통관에서 멈출 수 있습니다.",
          "사진 후기와 최근 날짜를 먼저 봅니다. 번역된 글과 사진이 다르면 사진을 봅니다.",
          "주문 버튼은 알리익스프레스에 있습니다. 여기서는 검색 입구와 체크리스트만 제공합니다.",
        ],
      },
    ],
  },
  {
    slug: "products",
    title: "상품 소개",
    nav: "상품",
    short: "가격보다 먼저 볼 네 가지와 예시 상품",
    lead: "아래 상품은 카테고리를 보여 주기 위한 소개입니다. 실시간 재고, 쿠폰, 도착일은 알리익스프레스 검색 결과에서 다시 확인해야 합니다.",
    blocks: [
      {
        type: "steps",
        items: [
          {
            title: "스토어 지표",
            body: "주문 수만이 아니라 최근 후기, 스토어 운영 기간, 답변 속도를 같이 봅니다.",
          },
          {
            title: "배송 옵션",
            body: "같은 상품도 출고지에 따라 기간과 관부가세 안내가 달라집니다.",
          },
          {
            title: "반품 문구",
            body: "15일처럼 보이는 숫자도 상품 예외가 있을 수 있습니다. 설명 하단의 반품 조건을 펼쳐 읽습니다.",
          },
          {
            title: "총액",
            body: "상품가, 배송비, 적용된 쿠폰, 표시된 세금을 더한 뒤 다른 판매자와 비교합니다.",
          },
        ],
      },
      {
        type: "p",
        text: "예시 이미지는 안내를 돕기 위한 카탈로그 사진이며, 특정 판매자의 현재 상품 사진이 아닙니다. 버튼을 누르면 해당 키워드의 알리익스프레스 검색으로 이동합니다.",
      },
    ],
  },
];

export const listedGuides = guides.filter((guide) => guide.slug !== "discount" && guide.slug !== "products");

export const faqs = [
  {
    q: "여기서 회원 가입하나요?",
    a: "하지 않습니다. 계정, 주문, 환불은 알리익스프레스에서 직접 진행합니다. 이 사이트는 제휴 안내만 합니다.",
  },
  {
    q: "알리익스프레스 공식 사이트인가요?",
    a: "아닙니다. 할인·배송·반품·환불·직구·상품을 설명하는 제휴 소개 페이지입니다.",
  },
  {
    q: "할인 정보가 실시간으로 바뀌나요?",
    a: "상품 가격은 실시간으로 보여 주지 않습니다. 할인코드는 행사마다 목록을 교체하고, 적힌 기간이 지나면 화면에서 만료로 나눕니다. 적용 여부는 알리익스프레스 결제 화면이 기준입니다.",
  },
  {
    q: "배송은 보통 며칠인가요?",
    a: "상품과 출고지마다 다릅니다. 주문하려는 페이지의 도착 예정일을 기준으로 보세요.",
  },
  {
    q: "링크를 누르면 무엇이 추적되나요?",
    a: "알리익스프레스로 이동하는 제휴 안내 링크입니다. 구매가 성사되면 제휴 프로그램 기준으로 수수료가 발생할 수 있습니다. 상품 가격에 수수료가 더해져 청구되지는 않습니다.",
  },
];

export function findGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
