export type Lang = 'en' | 'kr';

export type StringKey =
  | 'nav.men'
  | 'nav.women'
  | 'nav.kids'
  | 'nav.sale'
  | 'nav.search'
  | 'nav.account'
  | 'nav.cart'
  | 'nav.filters'
  | 'footer.customerService'
  | 'footer.shop'
  | 'footer.aboutUs'
  | 'footer.followUs'
  | 'footer.contactUs'
  | 'footer.shippingInfo'
  | 'footer.returns'
  | 'footer.faqs'
  | 'footer.men'
  | 'footer.women'
  | 'footer.kids'
  | 'footer.sale'
  | 'footer.story'
  | 'footer.careers'
  | 'footer.sustainability'
  | 'footer.copy'
  | 'home.shopNow'
  | 'home.featuredProducts'
  | 'home.categorySectionMen'
  | 'home.categorySectionWomen'
  | 'home.categorySectionKids'
  | 'home.discoverMore'
  | 'home.newClassics'
  | 'home.brandStory'
  | 'home.madeWithIntention'
  | 'home.happyAthletes'
  | 'home.countries'
  | 'home.productsSold'
  | 'listing.filters'
  | 'listing.sortBy'
  | 'listing.size'
  | 'listing.priceRange'
  | 'listing.clearFilters'
  | 'listing.noProductsFound'
  | 'listing.tryAdjusting'
  | 'listing.product'
  | 'listing.products'
  | 'listing.mobileFilters'
  | 'listing.sort.featured'
  | 'listing.sort.priceLow'
  | 'listing.sort.priceHigh'
  | 'listing.sort.newest'
  | 'detail.selectColor'
  | 'detail.selectSize'
  | 'detail.addToCart'
  | 'detail.addedToCart'
  | 'detail.productNotFound'
  | 'detail.continueShopping'
  | 'detail.pleaseSelectSize'
  | 'detail.pleaseSelectColor'
  | 'detail.addedToCartToast'
  | 'detail.customerReviews'
  | 'detail.relatedYouMayAlsoLike'
  | 'detail.freeShipping'
  | 'detail.premiumMaterials'
  | 'detail.returns30Day'
  | 'cart.yourCartIsEmpty'
  | 'cart.looksLikeYouHaveNotAddedAnyItems'
  | 'cart.startShopping'
  | 'cart.shoppingCart'
  | 'cart.orderSummary'
  | 'cart.subtotal'
  | 'cart.shipping'
  | 'cart.free'
  | 'cart.tax'
  | 'cart.total'
  | 'cart.proceedToCheckout'
  | 'cart.continueShopping'
  | 'cart.shippingQualifiedText'
  | 'cart.addMoreForFreeShipping'
  | 'cart.qty'
  | 'cart.size'
  | 'cart.color'
  | 'cart.remove'
  | 'checkout.checkout'
  | 'checkout.customerInformation'
  | 'checkout.fullName'
  | 'checkout.email'
  | 'checkout.phoneNumber'
  | 'checkout.shippingAddress'
  | 'checkout.streetAddress'
  | 'checkout.city'
  | 'checkout.state'
  | 'checkout.pinCode'
  | 'checkout.paymentInformation'
  | 'checkout.cardNumber'
  | 'checkout.expiryDate'
  | 'checkout.cvv'
  | 'checkout.requiredFields'
  | 'checkout.orderConfirmed'
  | 'checkout.thankYou'
  | 'checkout.confirmationEmail'
  | 'checkout.redirectingToHome'
  | 'checkout.proceedPay'
  | 'checkout.securePayment'
  | 'login.signIn'
  | 'login.welcomeBack'
  | 'login.signedInTo'
  | 'login.enterStore'
  | 'login.oneEight'
  | 'login.googleContinue'
  | 'login.or'
  | 'login.email'
  | 'login.password'
  | 'login.forgot'
  | 'login.signingIn'
  | 'login.createAccount'
  | 'login.backToStore'
  | 'signup.createAccount'
  | 'signup.welcomeTo'
  | 'signup.yourAccountIsReady'
  | 'signup.enterStore'
  | 'signup.oneEight'
  | 'signup.createAccountHeading'
  | 'signup.googleContinue'
  | 'signup.or'
  | 'signup.fullName'
  | 'signup.email'
  | 'signup.password'
  | 'signup.creatingAccount'
  | 'signup.alreadyHaveAccount'
  | 'signup.signIn'
  | 'signup.backToStore';

const STRINGS: Record<Lang, Record<StringKey, string>> = {
  en: {
    'nav.men': 'Men',
    'nav.women': 'Women',
    'nav.kids': 'Kids',
    'nav.sale': 'Sale',
    'nav.search': 'Search',
    'nav.account': 'Account',
    'nav.cart': 'Cart',

    'nav.filters': 'Filters',

    'footer.customerService': 'Customer Service',
    'footer.shop': 'Shop',
    'footer.aboutUs': 'About Us',
    'footer.followUs': 'Follow Us',
    'footer.contactUs': 'Contact Us',
    'footer.shippingInfo': 'Shipping Info',
    'footer.returns': 'Returns',
    'footer.faqs': 'FAQs',
    'footer.men': 'Men',
    'footer.women': 'Women',
    'footer.kids': 'Kids',
    'footer.sale': 'Sale',
    'footer.story': 'Our Story',
    'footer.careers': 'Careers',
    'footer.sustainability': 'Sustainability',
    'footer.copy': '© 2026 Sportify. All Rights Reserved',

    'home.shopNow': 'Shop Now',
    'home.featuredProducts': 'FEATURED PRODUCTS',
    'home.categorySectionMen': 'MEN',
    'home.categorySectionWomen': 'WOMEN',
    'home.categorySectionKids': 'KIDS',
    'home.discoverMore': 'Discover More',
    'home.newClassics': 'THE NEW CLASSICS',
    'home.brandStory': 'MADE WITH INTENTION',
    'home.madeWithIntention': 'MADE WITH INTENTION',
    'home.happyAthletes': 'Happy Athletes',
    'home.countries': 'Countries Worldwide',
    'home.productsSold': 'Products Sold',

    'listing.filters': 'Filters',
    'listing.sortBy': 'Sort By',
    'listing.size': 'Size',
    'listing.priceRange': 'Price Range',
    'listing.clearFilters': 'Clear Filters',
    'listing.noProductsFound': 'No products found',
    'listing.tryAdjusting': 'Try adjusting your filters',
    'listing.product': 'product',
    'listing.products': 'products',
    'listing.mobileFilters': 'Filters',
    'listing.sort.featured': 'Featured',
    'listing.sort.priceLow': 'Price: Low to High',
    'listing.sort.priceHigh': 'Price: High to Low',
    'listing.sort.newest': 'Newest',

    'detail.selectColor': 'Select Color',
    'detail.selectSize': 'Select Size',
    'detail.addToCart': 'Add to Cart',
    'detail.addedToCart': 'Added to Cart',
    'detail.productNotFound': 'Product not found',
    'detail.continueShopping': 'Continue Shopping',
    'detail.pleaseSelectSize': 'Please select a size',
    'detail.pleaseSelectColor': 'Please select a color',
    'detail.addedToCartToast': 'Added to cart!',
    'detail.customerReviews': 'Customer Reviews',
    'detail.relatedYouMayAlsoLike': 'You May Also Like',
    'detail.freeShipping': 'Free Shipping',
    'detail.premiumMaterials': 'Premium Materials',
    'detail.returns30Day': '30-Day Returns',

    'cart.yourCartIsEmpty': 'Your cart is empty',
    'cart.looksLikeYouHaveNotAddedAnyItems': "Looks like you haven't added any items to your cart yet. Start shopping to fill it up!",
    'cart.startShopping': 'Start Shopping',
    'cart.shoppingCart': 'Shopping Cart',
    'cart.orderSummary': 'Order Summary',
    'cart.subtotal': 'Subtotal',
    'cart.shipping': 'Shipping',
    'cart.free': 'FREE',
    'cart.tax': 'Tax (5%)',
    'cart.total': 'Total',
    'cart.proceedToCheckout': 'Proceed to Checkout',
    'cart.continueShopping': 'Continue Shopping',
    'cart.shippingQualifiedText': "You've qualified for free shipping!",
    'cart.addMoreForFreeShipping': 'Add {amount} more for free shipping',
    'cart.qty': 'Qty',
    'cart.size': 'Size',
    'cart.color': 'Color',
    'cart.remove': 'Remove',

    'checkout.checkout': 'Checkout',
    'checkout.customerInformation': 'Customer Information',
    'checkout.fullName': 'Full Name *',
    'checkout.email': 'Email *',
    'checkout.phoneNumber': 'Phone Number *',
    'checkout.shippingAddress': 'Shipping Address',
    'checkout.streetAddress': 'Street Address *',
    'checkout.city': 'City *',
    'checkout.state': 'State *',
    'checkout.pinCode': 'PIN Code *',
    'checkout.paymentInformation': 'Payment Information',
    'checkout.cardNumber': 'Card Number',
    'checkout.expiryDate': 'Expiry Date',
    'checkout.cvv': 'CVV',
    'checkout.requiredFields': 'Please fill in all required fields',
    'checkout.orderConfirmed': 'Order Confirmed!',
    'checkout.thankYou': 'Thank you for your purchase. Your order has been successfully placed.',
    'checkout.confirmationEmail': 'You will receive a confirmation email shortly.',
    'checkout.redirectingToHome': 'Redirecting to home...',
    'checkout.proceedPay': 'Pay {total}',
    'checkout.securePayment': 'Your payment information is secure and encrypted',

    'login.signIn': 'Sign in.',
    'login.welcomeBack': 'Welcome back.',
    'login.signedInTo': "You're signed in to One Eight.",
    'login.enterStore': 'Enter the store',
    'login.oneEight': 'One Eight',
    'login.googleContinue': 'Continue with Google',
    'login.or': 'or',
    'login.email': 'Email',
    'login.password': 'Password',
    'login.forgot': 'Forgot?',
    'login.signingIn': 'Signing in…',
    'login.createAccount': 'Create an account',
    'login.backToStore': '← Back to store',

    'signup.createAccount': 'Create account',
    'signup.welcomeTo': 'Welcome to One Eight.',
    'signup.yourAccountIsReady': 'Your account is ready. Start exploring.',
    'signup.enterStore': 'Enter the store',
    'signup.oneEight': 'One Eight',
    'signup.createAccountHeading': 'Create account.',
    'signup.googleContinue': 'Continue with Google',
    'signup.or': 'or',
    'signup.fullName': 'Full Name',
    'signup.email': 'Email',
    'signup.password': 'Password',
    'signup.creatingAccount': 'Creating account…',
    'signup.alreadyHaveAccount': 'Already have an account?',
    'signup.signIn': 'Sign in',
    'signup.backToStore': '← Back to store',
  },
  kr: {
    'nav.men': '남성',
    'nav.women': '여성',
    'nav.kids': '키즈',
    'nav.sale': '세일',
    'nav.search': '검색',
    'nav.account': '계정',
    'nav.cart': '장바구니',

    'nav.filters': '필터',

    'footer.customerService': '고객 서비스',
    'footer.shop': '쇼핑',
    'footer.aboutUs': '회사 소개',
    'footer.followUs': '팔로우',
    'footer.contactUs': '문의하기',
    'footer.shippingInfo': '배송 안내',
    'footer.returns': '반품',
    'footer.faqs': 'FAQ',
    'footer.men': '남성',
    'footer.women': '여성',
    'footer.kids': '키즈',
    'footer.sale': '세일',
    'footer.story': '스토리',
    'footer.careers': '채용',
    'footer.sustainability': '지속가능성',
    'footer.copy': '© 2026 Sportify. All Rights Reserved',

    'home.shopNow': '지금 쇼핑하기',
    'home.featuredProducts': '추천 상품',
    'home.categorySectionMen': '남성',
    'home.categorySectionWomen': '여성',
    'home.categorySectionKids': '키즈',
    'home.discoverMore': '더 알아보기',
    'home.newClassics': '새로운 클래식',
    'home.brandStory': '의도를 담아 만들었습니다',
    'home.madeWithIntention': '의도를 담아 만들었습니다',
    'home.happyAthletes': '행복한 운동선수',
    'home.countries': '전 세계 국가',
    'home.productsSold': '판매된 상품',

    'listing.filters': '필터',
    'listing.sortBy': '정렬 기준',
    'listing.size': '사이즈',
    'listing.priceRange': '가격 범위',
    'listing.clearFilters': '필터 초기화',
    'listing.noProductsFound': '상품이 없습니다',
    'listing.tryAdjusting': '필터를 조정해 보세요',
    'listing.product': '상품',
    'listing.products': '상품',
    'listing.mobileFilters': '필터',
    'listing.sort.featured': '추천',
    'listing.sort.priceLow': '가격: 낮은 순',
    'listing.sort.priceHigh': '가격: 높은 순',
    'listing.sort.newest': '최신',

    'detail.selectColor': '색상 선택',
    'detail.selectSize': '사이즈 선택',
    'detail.addToCart': '장바구니 담기',
    'detail.addedToCart': '장바구니에 담았습니다',
    'detail.productNotFound': '상품을 찾을 수 없습니다',
    'detail.continueShopping': '계속 쇼핑하기',
    'detail.pleaseSelectSize': '사이즈를 선택해 주세요',
    'detail.pleaseSelectColor': '색상을 선택해 주세요',
    'detail.addedToCartToast': '장바구니에 담았습니다!',
    'detail.customerReviews': '고객 리뷰',
    'detail.relatedYouMayAlsoLike': '함께 보면 좋은 상품',
    'detail.freeShipping': '무료 배송',
    'detail.premiumMaterials': '프리미엄 소재',
    'detail.returns30Day': '30일 반품',

    'cart.yourCartIsEmpty': '장바구니가 비어 있습니다',
    'cart.looksLikeYouHaveNotAddedAnyItems': '아직 장바구니에 담긴 상품이 없어요. 지금 쇼핑해서 채워보세요!',
    'cart.startShopping': '쇼핑 시작',
    'cart.shoppingCart': '장바구니',
    'cart.orderSummary': '주문 요약',
    'cart.subtotal': '소계',
    'cart.shipping': '배송',
    'cart.free': '무료',
    'cart.tax': '세금 (5%)',
    'cart.total': '총액',
    'cart.proceedToCheckout': '결제로 진행',
    'cart.continueShopping': '계속 쇼핑하기',
    'cart.shippingQualifiedText': '무료 배송 조건을 달성하셨습니다!',
    'cart.addMoreForFreeShipping': '무료 배송을 위해 {amount}을(를) 더 담아보세요',
    'cart.qty': '수량',
    'cart.size': '사이즈',
    'cart.color': '색상',
    'cart.remove': '삭제',

    'checkout.checkout': '결제',
    'checkout.customerInformation': '고객 정보',
    'checkout.fullName': '이름 *',
    'checkout.email': '이메일 *',
    'checkout.phoneNumber': '전화번호 *',
    'checkout.shippingAddress': '배송 주소',
    'checkout.streetAddress': '주소 *',
    'checkout.city': '도시 *',
    'checkout.state': '주/도 *',
    'checkout.pinCode': '우편번호 *',
    'checkout.paymentInformation': '결제 정보',
    'checkout.cardNumber': '카드 번호',
    'checkout.expiryDate': '유효기간',
    'checkout.cvv': 'CVV',
    'checkout.requiredFields': '필수 항목을 모두 입력해 주세요',
    'checkout.orderConfirmed': '주문이 완료되었습니다!',
    'checkout.thankYou': '구매해 주셔서 감사합니다. 주문이 성공적으로 접수되었습니다.',
    'checkout.confirmationEmail': '곧 확인 이메일을 보내드릴게요.',
    'checkout.redirectingToHome': '홈으로 이동 중...',
    'checkout.proceedPay': '총액 {total} 결제',
    'checkout.securePayment': '결제 정보는 안전하게 암호화되어 있습니다',

    'login.signIn': '로그인.',
    'login.welcomeBack': '환영합니다.',
    'login.signedInTo': 'One Eight에 로그인되었습니다.',
    'login.enterStore': '스토어로 이동',
    'login.oneEight': 'One Eight',
    'login.googleContinue': 'Google로 계속하기',
    'login.or': '또는',
    'login.email': '이메일',
    'login.password': '비밀번호',
    'login.forgot': '비밀번호를 잊으셨나요?',
    'login.signingIn': '로그인 중…',
    'login.createAccount': '계정 만들기',
    'login.backToStore': '← 스토어로 돌아가기',

    'signup.createAccount': '계정 만들기',
    'signup.welcomeTo': 'One Eight에 오신 것을 환영합니다.',
    'signup.yourAccountIsReady': '계정 준비가 완료되었습니다. 둘러보세요.',
    'signup.enterStore': '스토어로 이동',
    'signup.oneEight': 'One Eight',
    'signup.createAccountHeading': '계정 만들기',
    'signup.googleContinue': 'Google로 계속하기',
    'signup.or': '또는',
    'signup.fullName': '이름',
    'signup.email': '이메일',
    'signup.password': '비밀번호',
    'signup.creatingAccount': '계정 생성 중…',
    'signup.alreadyHaveAccount': '이미 계정이 있나요?',
    'signup.signIn': '로그인',
    'signup.backToStore': '← 스토어로 돌아가기',
  },
};

export function t(lang: Lang, key: StringKey) {
  return STRINGS[lang][key];
}

