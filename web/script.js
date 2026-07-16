/* ============================================
   FOOTSTRIKE - FOOTBALL BOOTS E-COMMERCE JS
   ============================================ */

// ===== SVG SHOE GENERATOR =====
function getShoeSVG(product) {
    const c = product.colors;
    const w = 400, h = 250;
    let studs = '';

    // Stud patterns by surface type
    if (product.surface === 'FG') {
        studs = `
            <rect x="80" y="218" width="8" height="18" rx="2" fill="${c.stud}"/>
            <rect x="110" y="220" width="8" height="16" rx="2" fill="${c.stud}"/>
            <rect x="140" y="218" width="8" height="18" rx="2" fill="${c.stud}"/>
            <rect x="170" y="220" width="8" height="16" rx="2" fill="${c.stud}"/>
            <rect x="200" y="218" width="8" height="18" rx="2" fill="${c.stud}"/>
            <rect x="230" y="220" width="8" height="16" rx="2" fill="${c.stud}"/>
            <rect x="260" y="218" width="8" height="18" rx="2" fill="${c.stud}"/>
            <rect x="290" y="220" width="8" height="16" rx="2" fill="${c.stud}"/>
            <rect x="100" y="224" width="7" height="14" rx="2" fill="${c.stud}"/>
            <rect x="130" y="226" width="7" height="12" rx="2" fill="${c.stud}"/>
            <rect x="160" y="224" width="7" height="14" rx="2" fill="${c.stud}"/>
            <rect x="190" y="226" width="7" height="12" rx="2" fill="${c.stud}"/>
            <rect x="220" y="224" width="7" height="14" rx="2" fill="${c.stud}"/>
            <rect x="250" y="226" width="7" height="12" rx="2" fill="${c.stud}"/>
            <rect x="280" y="224" width="7" height="14" rx="2" fill="${c.stud}"/>
        `;
    } else if (product.surface === 'AG') {
        studs = `
            <circle cx="85" cy="228" r="5" fill="${c.stud}"/>
            <circle cx="115" cy="228" r="5" fill="${c.stud}"/>
            <circle cx="145" cy="228" r="5" fill="${c.stud}"/>
            <circle cx="175" cy="228" r="5" fill="${c.stud}"/>
            <circle cx="205" cy="228" r="5" fill="${c.stud}"/>
            <circle cx="235" cy="228" r="5" fill="${c.stud}"/>
            <circle cx="265" cy="228" r="5" fill="${c.stud}"/>
            <circle cx="295" cy="228" r="5" fill="${c.stud}"/>
            <circle cx="100" cy="228" r="4" fill="${c.stud}"/>
            <circle cx="130" cy="228" r="4" fill="${c.stud}"/>
            <circle cx="160" cy="228" r="4" fill="${c.stud}"/>
            <circle cx="190" cy="228" r="4" fill="${c.stud}"/>
            <circle cx="220" cy="228" r="4" fill="${c.stud}"/>
            <circle cx="250" cy="228" r="4" fill="${c.stud}"/>
            <circle cx="280" cy="228" r="4" fill="${c.stud}"/>
            <circle cx="310" cy="228" r="4" fill="${c.stud}"/>
            <circle cx="90" cy="234" r="3.5" fill="${c.stud}"/>
            <circle cx="120" cy="234" r="3.5" fill="${c.stud}"/>
            <circle cx="150" cy="234" r="3.5" fill="${c.stud}"/>
            <circle cx="180" cy="234" r="3.5" fill="${c.stud}"/>
            <circle cx="210" cy="234" r="3.5" fill="${c.stud}"/>
            <circle cx="240" cy="234" r="3.5" fill="${c.stud}"/>
            <circle cx="270" cy="234" r="3.5" fill="${c.stud}"/>
            <circle cx="300" cy="234" r="3.5" fill="${c.stud}"/>
        `;
    } else if (product.surface === 'TF') {
        studs = `
            <rect x="75" y="224" width="12" height="6" rx="3" fill="${c.stud}"/>
            <rect x="95" y="226" width="12" height="6" rx="3" fill="${c.stud}"/>
            <rect x="115" y="224" width="12" height="6" rx="3" fill="${c.stud}"/>
            <rect x="135" y="226" width="12" height="6" rx="3" fill="${c.stud}"/>
            <rect x="155" y="224" width="12" height="6" rx="3" fill="${c.stud}"/>
            <rect x="175" y="226" width="12" height="6" rx="3" fill="${c.stud}"/>
            <rect x="195" y="224" width="12" height="6" rx="3" fill="${c.stud}"/>
            <rect x="215" y="226" width="12" height="6" rx="3" fill="${c.stud}"/>
            <rect x="235" y="224" width="12" height="6" rx="3" fill="${c.stud}"/>
            <rect x="255" y="226" width="12" height="6" rx="3" fill="${c.stud}"/>
            <rect x="275" y="224" width="12" height="6" rx="3" fill="${c.stud}"/>
            <rect x="295" y="226" width="12" height="6" rx="3" fill="${c.stud}"/>
            <rect x="85" y="232" width="12" height="6" rx="3" fill="${c.stud}"/>
            <rect x="105" y="232" width="12" height="6" rx="3" fill="${c.stud}"/>
            <rect x="125" y="232" width="12" height="6" rx="3" fill="${c.stud}"/>
            <rect x="145" y="232" width="12" height="6" rx="3" fill="${c.stud}"/>
            <rect x="165" y="232" width="12" height="6" rx="3" fill="${c.stud}"/>
            <rect x="185" y="232" width="12" height="6" rx="3" fill="${c.stud}"/>
            <rect x="205" y="232" width="12" height="6" rx="3" fill="${c.stud}"/>
            <rect x="225" y="232" width="12" height="6" rx="3" fill="${c.stud}"/>
            <rect x="245" y="232" width="12" height="6" rx="3" fill="${c.stud}"/>
            <rect x="265" y="232" width="12" height="6" rx="3" fill="${c.stud}"/>
            <rect x="285" y="232" width="12" height="6" rx="3" fill="${c.stud}"/>
        `;
    } else {
        // IC - flat indoor sole
        studs = `
            <rect x="70" y="225" width="250" height="8" rx="4" fill="${c.sole}" opacity="0.5"/>
        `;
    }

    // Brand logo overlay
    let logo = '';
    if (product.brand === 'Nike') {
        // Nike Swoosh
        logo = `<path d="M100,150 C130,120 200,100 310,115 C290,105 200,100 120,145 Z" fill="${c.logo}" opacity="0.9"/>
                <path d="M95,155 C125,125 195,108 300,120" stroke="${c.logo}" stroke-width="3" fill="none" opacity="0.6"/>`;
    } else if (product.brand === 'Adidas') {
        // Three stripes
        logo = `
            <line x1="200" y1="95" x2="240" y2="195" stroke="${c.logo}" stroke-width="6" stroke-linecap="round" opacity="0.9"/>
            <line x1="218" y1="92" x2="258" y2="195" stroke="${c.logo}" stroke-width="6" stroke-linecap="round" opacity="0.9"/>
            <line x1="236" y1="90" x2="276" y2="195" stroke="${c.logo}" stroke-width="6" stroke-linecap="round" opacity="0.9"/>
        `;
    } else if (product.brand === 'Puma') {
        // Puma Formstrip
        logo = `<path d="M90,165 C130,130 200,115 310,120 C290,140 200,145 120,175 Z" fill="${c.logo}" opacity="0.85"/>
                <path d="M100,158 C140,128 210,118 300,125" stroke="${c.logo}" stroke-width="2.5" fill="none" opacity="0.5"/>`;
    } else if (product.brand === 'Mizuno') {
        // Mizuno Runbird
        logo = `<path d="M85,155 Q150,110 260,108 L270,115 Q160,118 95,158 Z" fill="${c.logo}" opacity="0.85"/>
                <path d="M90,162 Q155,118 265,115 L268,120 Q155,124 100,164 Z" fill="${c.logo}" opacity="0.6"/>
                <path d="M260,108 Q280,115 310,140 L305,145 Q275,120 258,114 Z" fill="${c.logo}" opacity="0.7"/>`;
    } else if (product.brand === 'New Balance') {
        // NB Logo
        logo = `<text x="175" y="155" font-family="Arial Black, sans-serif" font-size="38" font-weight="900" fill="${c.logo}" opacity="0.85">NB</text>`;
    }

    // Upper texture pattern
    let pattern = '';
    if (c.pattern === 'knit') {
        pattern = `
            <path d="M100,110 Q140,105 180,112 Q220,118 260,110 Q300,102 330,108" stroke="${c.upperLight}" stroke-width="1" fill="none" opacity="0.4"/>
            <path d="M95,125 Q135,120 175,127 Q215,133 255,125 Q295,117 325,123" stroke="${c.upperLight}" stroke-width="1" fill="none" opacity="0.4"/>
            <path d="M90,140 Q130,135 170,142 Q210,148 250,140 Q290,132 320,138" stroke="${c.upperLight}" stroke-width="1" fill="none" opacity="0.4"/>
            <path d="M88,155 Q128,150 168,157 Q208,163 248,155 Q288,147 318,153" stroke="${c.upperLight}" stroke-width="1" fill="none" opacity="0.3"/>
        `;
    } else if (c.pattern === 'leather') {
        pattern = `
            <path d="M90,130 Q150,125 210,132 Q270,138 330,128" stroke="${c.upperLight}" stroke-width="0.8" fill="none" opacity="0.3"/>
            <path d="M85,150 Q145,145 205,152 Q265,158 325,148" stroke="${c.upperLight}" stroke-width="0.8" fill="none" opacity="0.3"/>
            <path d="M82,170 Q142,165 202,172 Q262,178 322,168" stroke="${c.upperLight}" stroke-width="0.8" fill="none" opacity="0.25"/>
        `;
    } else if (c.pattern === 'speed') {
        pattern = `
            <path d="M80,120 L340,105" stroke="${c.upperLight}" stroke-width="1.5" fill="none" opacity="0.3"/>
            <path d="M82,140 L335,125" stroke="${c.upperLight}" stroke-width="1.5" fill="none" opacity="0.3"/>
            <path d="M84,160 L330,145" stroke="${c.upperLight}" stroke-width="1.5" fill="none" opacity="0.3"/>
            <path d="M86,180 L325,165" stroke="${c.upperLight}" stroke-width="1.2" fill="none" opacity="0.25"/>
        `;
    }

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" height="100%">
        <defs>
            <linearGradient id="upper${product.id}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:${c.upper};stop-opacity:1"/>
                <stop offset="100%" style="stop-color:${c.upperDark};stop-opacity:1"/>
            </linearGradient>
            <linearGradient id="sole${product.id}" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style="stop-color:${c.sole};stop-opacity:1"/>
                <stop offset="100%" style="stop-color:${c.soleDark};stop-opacity:1"/>
            </linearGradient>
            <filter id="shadow${product.id}">
                <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="rgba(0,0,0,0.15)"/>
            </filter>
        </defs>

        <!-- Shadow -->
        <ellipse cx="200" cy="242" rx="140" ry="8" fill="rgba(0,0,0,0.08)"/>

        <!-- Studs -->
        ${studs}

        <!-- Sole plate -->
        <path d="M68,210 Q65,215 65,220 L65,224 Q65,230 75,230 L330,230 Q340,230 340,224 L340,220 Q340,215 335,210 Z" 
              fill="url(#sole${product.id})" filter="url(#shadow${product.id})"/>
        <path d="M70,212 L335,212" stroke="${c.soleHighlight}" stroke-width="1" fill="none" opacity="0.4"/>

        <!-- Upper body -->
        <path d="M70,210 
                 L70,180 
                 Q70,140 90,115 
                 Q110,90 145,80 
                 Q170,72 200,70 
                 L230,68 
                 Q260,67 285,72 
                 Q310,78 330,90 
                 Q345,100 348,115 
                 L348,140 
                 Q348,175 340,200 
                 Q338,210 335,210 Z" 
              fill="url(#upper${product.id})" filter="url(#shadow${product.id})"/>

        <!-- Collar / ankle area -->
        <path d="M70,180 Q68,160 72,145 Q78,120 100,105 Q125,88 160,78 Q185,72 210,70" 
              stroke="${c.collar}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.8"/>

        <!-- Heel counter -->
        <path d="M68,210 L68,170 Q68,155 72,145 Q75,138 80,135 L85,140 Q78,148 75,158 Q72,170 72,180 L72,210 Z" 
              fill="${c.heel}" opacity="0.7"/>

        <!-- Texture pattern -->
        ${pattern}

        <!-- Brand logo -->
        ${logo}

        <!-- Tongue -->
        <path d="M200,70 Q195,55 200,40 Q205,30 215,28 Q225,30 225,40 Q228,55 225,70" 
              fill="${c.tongue}" stroke="${c.tongueBorder}" stroke-width="1" opacity="0.9"/>
        <text x="205" y="55" font-family="Arial" font-size="10" font-weight="bold" fill="${c.tongueText}" text-anchor="middle" opacity="0.8">${product.brand.substring(0,3).toUpperCase()}</text>

        <!-- Lace holes -->
        <circle cx="185" cy="78" r="2.5" fill="${c.laceHole}" opacity="0.6"/>
        <circle cx="195" cy="72" r="2.5" fill="${c.laceHole}" opacity="0.6"/>
        <circle cx="210" cy="72" r="2.5" fill="${c.laceHole}" opacity="0.6"/>
        <circle cx="222" cy="78" r="2.5" fill="${c.laceHole}" opacity="0.6"/>

        <!-- Laces -->
        <line x1="185" y1="78" x2="222" y2="78" stroke="${c.laces}" stroke-width="1.5" opacity="0.7"/>
        <line x1="192" y1="73" x2="215" y2="73" stroke="${c.laces}" stroke-width="1.5" opacity="0.7"/>

        <!-- Toe box detail -->
        <path d="M310,115 Q330,120 340,135 Q345,145 345,160 L340,165 Q342,150 338,140 Q332,128 318,120 Z" 
              fill="${c.toeDetail}" opacity="0.3"/>
    </svg>`;
}

// ===== PRODUCT DATA =====
const products = [
    {
        id: 1,
        name: "Nike Phantom GX Elite FG",
        brand: "Nike",
        price: 7990,
        originalPrice: 9990,
        surface: "FG",
        rating: 4.9,
        reviews: 234,
        badge: "sale",
        colors: {
            upper: "#2d5a27",
            upperDark: "#1a3d16",
            upperLight: "#4a8c3f",
            sole: "#1a1a1a",
            soleDark: "#111111",
            soleHighlight: "#555",
            stud: "#d4d4d4",
            logo: "#ff6b35",
            collar: "#ff6b35",
            heel: "#ff6b35",
            tongue: "#2d5a27",
            tongueBorder: "#1a3d16",
            tongueText: "#ffffff",
            laceHole: "#1a1a1a",
            laces: "#ffffff",
            toeDetail: "#ffffff",
            pattern: "knit"
        },
        sizes: [39, 40, 41, 42, 43, 44],
        description: "รองเท้าฟุตบอลระดับท็อป สำหรับสนามหญ้าจริง ระบบ Gripknit ช่วยควบคุมลูกบอลได้อย่างแม่นยำ",
        inStock: true,
        featured: true
    },
    {
        id: 2,
        name: "Nike Mercurial Superfly 9 Elite",
        brand: "Nike",
        price: 7490,
        originalPrice: 8990,
        surface: "FG",
        rating: 4.8,
        reviews: 189,
        badge: "hot",
        colors: {
            upper: "#c8e600",
            upperDark: "#a8c200",
            upperLight: "#e0ff33",
            sole: "#1a1a1a",
            soleDark: "#111111",
            soleHighlight: "#555",
            stud: "#d4d4d4",
            logo: "#1a1a1a",
            collar: "#1a1a1a",
            heel: "#c8e600",
            tongue: "#1a1a1a",
            tongueBorder: "#333",
            tongueText: "#c8e600",
            laceHole: "#1a1a1a",
            laces: "#1a1a1a",
            toeDetail: "#1a1a1a",
            pattern: "speed"
        },
        sizes: [40, 41, 42, 43, 44, 45],
        description: "ออกแบบมาเพื่อความเร็ว สัมผัสเบาสบาย Flyknit upper โอบรับเท้าแน่นสนิท",
        inStock: true,
        featured: true
    },
    {
        id: 3,
        name: "Adidas Predator Elite FG",
        brand: "Adidas",
        price: 6990,
        originalPrice: 8490,
        surface: "FG",
        rating: 4.7,
        reviews: 156,
        badge: "sale",
        colors: {
            upper: "#1a1a1a",
            upperDark: "#0d0d0d",
            upperLight: "#333333",
            sole: "#1a1a1a",
            soleDark: "#111111",
            soleHighlight: "#555",
            stud: "#d4d4d4",
            logo: "#e63946",
            collar: "#e63946",
            heel: "#e63946",
            tongue: "#1a1a1a",
            tongueBorder: "#333",
            tongueText: "#e63946",
            laceHole: "#e63946",
            laces: "#e63946",
            toeDetail: "#e63946",
            pattern: "knit"
        },
        sizes: [39, 40, 41, 42, 43, 44, 45],
        description: "Predator รุ่นใหม่ล่าสุด ผิวสัมผัส Controlweb ช่วยหมุนและควบคุมลูกบอลได้ดีเยี่ยม",
        inStock: true,
        featured: true
    },
    {
        id: 4,
        name: "Adidas Copa Pure 2+ FG",
        brand: "Adidas",
        price: 5990,
        originalPrice: null,
        surface: "FG",
        rating: 4.6,
        reviews: 98,
        badge: "new",
        colors: {
            upper: "#f5f0e8",
            upperDark: "#e0d8c8",
            upperLight: "#ffffff",
            sole: "#1a1a1a",
            soleDark: "#111111",
            soleHighlight: "#555",
            stud: "#c9a84c",
            logo: "#c9a84c",
            collar: "#c9a84c",
            heel: "#c9a84c",
            tongue: "#f5f0e8",
            tongueBorder: "#c9a84c",
            tongueText: "#1a1a1a",
            laceHole: "#1a1a1a",
            laces: "#f5f0e8",
            toeDetail: "#c9a84c",
            pattern: "leather"
        },
        sizes: [40, 41, 42, 43, 44],
        description: "หนัง kangaroo ระดับพรีเมียม สัมผัสนุ่มลื่น ออกแบบคลาสสิกทันสมัย",
        inStock: true,
        featured: true
    },
    {
        id: 5,
        name: "Puma Future Ultimate FG",
        brand: "Puma",
        price: 6490,
        originalPrice: 7990,
        surface: "FG",
        rating: 4.5,
        reviews: 87,
        badge: "sale",
        colors: {
            upper: "#ff6b00",
            upperDark: "#cc5500",
            upperLight: "#ff9944",
            sole: "#1a1a1a",
            soleDark: "#111111",
            soleHighlight: "#555",
            stud: "#d4d4d4",
            logo: "#1a1a1a",
            collar: "#1a1a1a",
            heel: "#1a1a1a",
            tongue: "#1a1a1a",
            tongueBorder: "#333",
            tongueText: "#ff6b00",
            laceHole: "#1a1a1a",
            laces: "#1a1a1a",
            toeDetail: "#ffffff",
            pattern: "knit"
        },
        sizes: [39, 40, 41, 42, 43, 44],
        description: "ผิวสัมผัส FUZIONFIT+ โอบรับเท้าแน่น กระชับทุกการเคลื่อนไหว",
        inStock: true,
        featured: false
    },
    {
        id: 6,
        name: "Mizuno Morelia Neo 4 Beta",
        brand: "Mizuno",
        price: 5490,
        originalPrice: null,
        surface: "FG",
        rating: 4.8,
        reviews: 142,
        badge: "new",
        colors: {
            upper: "#ffffff",
            upperDark: "#e8e8e8",
            upperLight: "#ffffff",
            sole: "#1a6b3c",
            soleDark: "#0d4d28",
            soleHighlight: "#2d8f50",
            stud: "#1a6b3c",
            logo: "#0033a0",
            collar: "#0033a0",
            heel: "#0033a0",
            tongue: "#ffffff",
            tongueBorder: "#0033a0",
            tongueText: "#0033a0",
            laceHole: "#0033a0",
            laces: "#ffffff",
            toeDetail: "#0033a0",
            pattern: "leather"
        },
        sizes: [38, 39, 40, 41, 42, 43, 44],
        description: "หนัง kangaroo เบามาก น้ำหนักเพียง 180 กรัม ให้ความรู้สึกเท้าเปล่า",
        inStock: true,
        featured: true
    },
    {
        id: 7,
        name: "Nike Phantom GX Elite AG",
        brand: "Nike",
        price: 7990,
        originalPrice: 9990,
        surface: "AG",
        rating: 4.9,
        reviews: 178,
        badge: "sale",
        colors: {
            upper: "#0d1b2a",
            upperDark: "#050e15",
            upperLight: "#1b3a5c",
            sole: "#ff6b35",
            soleDark: "#cc5528",
            soleHighlight: "#ff8855",
            stud: "#ff6b35",
            logo: "#ff6b35",
            collar: "#ff6b35",
            heel: "#ff6b35",
            tongue: "#0d1b2a",
            tongueBorder: "#1b3a5c",
            tongueText: "#ff6b35",
            laceHole: "#ff6b35",
            laces: "#ff6b35",
            toeDetail: "#ff6b35",
            pattern: "knit"
        },
        sizes: [39, 40, 41, 42, 43, 44],
        description: "พื้น AG ออกแบบมาเฉพาะสำหรับสนามหญ้าเทียม ยึดเกาะแน่น",
        inStock: true,
        featured: false
    },
    {
        id: 8,
        name: "Adidas X Crazyfast AG",
        brand: "Adidas",
        price: 5490,
        originalPrice: 6990,
        surface: "AG",
        rating: 4.6,
        reviews: 112,
        badge: "sale",
        colors: {
            upper: "#ffffff",
            upperDark: "#e0e0e0",
            upperLight: "#ffffff",
            sole: "#0033a0",
            soleDark: "#002280",
            soleHighlight: "#4466cc",
            stud: "#0033a0",
            logo: "#0033a0",
            collar: "#0033a0",
            heel: "#0033a0",
            tongue: "#ffffff",
            tongueBorder: "#0033a0",
            tongueText: "#0033a0",
            laceHole: "#0033a0",
            laces: "#ffffff",
            toeDetail: "#0033a0",
            pattern: "speed"
        },
        sizes: [40, 41, 42, 43, 44, 45],
        description: "ออกแบบมาเพื่อความเร็วบนสนามหญ้าเทียม น้ำหนักเบา",
        inStock: true,
        featured: false
    },
    {
        id: 9,
        name: "Mizuno Monarcida Neo AG",
        brand: "Mizuno",
        price: 4990,
        originalPrice: null,
        surface: "AG",
        rating: 4.7,
        reviews: 95,
        badge: "new",
        colors: {
            upper: "#f0ece4",
            upperDark: "#d8d0c0",
            upperLight: "#ffffff",
            sole: "#1a1a1a",
            soleDark: "#111111",
            soleHighlight: "#555",
            stud: "#1a1a1a",
            logo: "#c41e3a",
            collar: "#1a1a1a",
            heel: "#c41e3a",
            tongue: "#f0ece4",
            tongueBorder: "#c41e3a",
            tongueText: "#c41e3a",
            laceHole: "#1a1a1a",
            laces: "#f0ece4",
            toeDetail: "#c41e3a",
            pattern: "leather"
        },
        sizes: [38, 39, 40, 41, 42, 43],
        description: "หนัง kangaroo คุณภาพสูง พื้น AG ออกแบบเฉพาะสำหรับหญ้าเทียม",
        inStock: true,
        featured: false
    },
    {
        id: 10,
        name: "Puma Ultra Ultimate AG",
        brand: "Puma",
        price: 5290,
        originalPrice: 6490,
        surface: "AG",
        rating: 4.5,
        reviews: 67,
        badge: "hot",
        colors: {
            upper: "#e63946",
            upperDark: "#b82d38",
            upperLight: "#ff6b6b",
            sole: "#1a1a1a",
            soleDark: "#111111",
            soleHighlight: "#555",
            stud: "#d4d4d4",
            logo: "#1a1a1a",
            collar: "#1a1a1a",
            heel: "#1a1a1a",
            tongue: "#e63946",
            tongueBorder: "#b82d38",
            tongueText: "#ffffff",
            laceHole: "#1a1a1a",
            laces: "#1a1a1a",
            toeDetail: "#ffffff",
            pattern: "speed"
        },
        sizes: [39, 40, 41, 42, 43, 44],
        description: "ผิวสัมผัส ULTRAWEAVE เบามาก ออกแบบมาเพื่อความเร็ว",
        inStock: true,
        featured: false
    },
    {
        id: 11,
        name: "Nike Tiempo Legend 10 TF",
        brand: "Nike",
        price: 4490,
        originalPrice: 5490,
        surface: "TF",
        rating: 4.7,
        reviews: 203,
        badge: "sale",
        colors: {
            upper: "#1a5fb4",
            upperDark: "#0e3d7a",
            upperLight: "#3388dd",
            sole: "#1a1a1a",
            soleDark: "#111111",
            soleHighlight: "#555",
            stud: "#d4d4d4",
            logo: "#ffffff",
            collar: "#ffffff",
            heel: "#ffffff",
            tongue: "#1a5fb4",
            tongueBorder: "#0e3d7a",
            tongueText: "#ffffff",
            laceHole: "#ffffff",
            laces: "#ffffff",
            toeDetail: "#ffffff",
            pattern: "leather"
        },
        sizes: [39, 40, 41, 42, 43, 44, 45],
        description: "หนัง kangaroo อ่อนนุ่ม พื้น TF สำหรับพื้นเรียบและซีเมนต์",
        inStock: true,
        featured: true
    },
    {
        id: 12,
        name: "Adidas Copa Pure 2 TF",
        brand: "Adidas",
        price: 3990,
        originalPrice: null,
        surface: "TF",
        rating: 4.6,
        reviews: 134,
        badge: null,
        colors: {
            upper: "#f5f0e8",
            upperDark: "#e0d8c8",
            upperLight: "#ffffff",
            sole: "#1a1a1a",
            soleDark: "#111111",
            soleHighlight: "#555",
            stud: "#888888",
            logo: "#1a1a1a",
            collar: "#1a1a1a",
            heel: "#c9a84c",
            tongue: "#f5f0e8",
            tongueBorder: "#1a1a1a",
            tongueText: "#1a1a1a",
            laceHole: "#1a1a1a",
            laces: "#f5f0e8",
            toeDetail: "#c9a84c",
            pattern: "leather"
        },
        sizes: [39, 40, 41, 42, 43, 44],
        description: "หนังนิ่ม สัมผัสดี พื้น TF สำหรับพื้นเรียบ ใส่สบาย",
        inStock: true,
        featured: false
    },
    {
        id: 13,
        name: "Mizuno Rebula 3 TF",
        brand: "Mizuno",
        price: 3690,
        originalPrice: 4490,
        surface: "TF",
        rating: 4.8,
        reviews: 89,
        badge: "sale",
        colors: {
            upper: "#1a2744",
            upperDark: "#0d1522",
            upperLight: "#2d4466",
            sole: "#c9a84c",
            soleDark: "#a8893d",
            soleHighlight: "#dcc06a",
            stud: "#c9a84c",
            logo: "#c9a84c",
            collar: "#c9a84c",
            heel: "#c9a84c",
            tongue: "#1a2744",
            tongueBorder: "#c9a84c",
            tongueText: "#c9a84c",
            laceHole: "#c9a84c",
            laces: "#1a2744",
            toeDetail: "#c9a84c",
            pattern: "leather"
        },
        sizes: [38, 39, 40, 41, 42, 43, 44],
        description: "หนัง kangaroo คุณภาพสูง พื้น TF นุ่ม ยึดเกาะพื้นเรียบได้ดี",
        inStock: true,
        featured: false
    },
    {
        id: 14,
        name: "New Balance Tekela 4 Pro TF",
        brand: "New Balance",
        price: 3490,
        originalPrice: null,
        surface: "TF",
        rating: 4.5,
        reviews: 56,
        badge: "new",
        colors: {
            upper: "#1a1a1a",
            upperDark: "#0d0d0d",
            upperLight: "#333333",
            sole: "#e63946",
            soleDark: "#b82d38",
            soleHighlight: "#ff6b6b",
            stud: "#e63946",
            logo: "#ffffff",
            collar: "#ffffff",
            heel: "#e63946",
            tongue: "#1a1a1a",
            tongueBorder: "#e63946",
            tongueText: "#e63946",
            laceHole: "#e63946",
            laces: "#e63946",
            toeDetail: "#ffffff",
            pattern: "knit"
        },
        sizes: [40, 41, 42, 43, 44, 45],
        description: "ผิวสัมผัส Fantom Fit โอบรับเท้า พื้น TF สำหรับสนามหญ้าเทียมและพื้นเรียบ",
        inStock: true,
        featured: false
    },
    {
        id: 15,
        name: "Nike Phantom Luna Elite IC",
        brand: "Nike",
        price: 4990,
        originalPrice: 5990,
        surface: "IC",
        rating: 4.7,
        reviews: 78,
        badge: "sale",
        colors: {
            upper: "#7b2d8e",
            upperDark: "#5e1f6b",
            upperLight: "#a044b5",
            sole: "#1a1a1a",
            soleDark: "#111111",
            soleHighlight: "#555",
            stud: "#888888",
            logo: "#ff6b35",
            collar: "#ff6b35",
            heel: "#ff6b35",
            tongue: "#7b2d8e",
            tongueBorder: "#5e1f6b",
            tongueText: "#ff6b35",
            laceHole: "#ff6b35",
            laces: "#ff6b35",
            toeDetail: "#ff6b35",
            pattern: "knit"
        },
        sizes: [39, 40, 41, 42, 43, 44],
        description: "ออกแบบมาสำหรับพื้นในร่ม พื้น IC สำหรับพื้นไม้และซีเมนต์",
        inStock: true,
        featured: false
    },
    {
        id: 16,
        name: "Adidas Mundial Goal IC",
        brand: "Adidas",
        price: 4290,
        originalPrice: null,
        surface: "IC",
        rating: 4.6,
        reviews: 67,
        badge: "new",
        colors: {
            upper: "#ffffff",
            upperDark: "#e8e8e8",
            upperLight: "#ffffff",
            sole: "#1a1a1a",
            soleDark: "#111111",
            soleHighlight: "#555",
            stud: "#888888",
            logo: "#1a1a1a",
            collar: "#1a1a1a",
            heel: "#1a1a1a",
            tongue: "#ffffff",
            tongueBorder: "#1a1a1a",
            tongueText: "#1a1a1a",
            laceHole: "#1a1a1a",
            laces: "#ffffff",
            toeDetail: "#1a1a1a",
            pattern: "leather"
        },
        sizes: [39, 40, 41, 42, 43, 44, 45],
        description: "รองเท้าฟุตบอลอินดอร์คลาสสิก หนังนิ่ม พื้นกันลื่น",
        inStock: true,
        featured: false
    },
    {
        id: 17,
        name: "Puma King Ultimate FG",
        brand: "Puma",
        price: 5990,
        originalPrice: 7490,
        surface: "FG",
        rating: 4.7,
        reviews: 145,
        badge: "sale",
        colors: {
            upper: "#f5f0e8",
            upperDark: "#e0d8c8",
            upperLight: "#ffffff",
            sole: "#1a1a1a",
            soleDark: "#111111",
            soleHighlight: "#555",
            stud: "#d4d4d4",
            logo: "#1a1a1a",
            collar: "#1a1a1a",
            heel: "#1a1a1a",
            tongue: "#f5f0e8",
            tongueBorder: "#1a1a1a",
            tongueText: "#1a1a1a",
            laceHole: "#1a1a1a",
            laces: "#f5f0e8",
            toeDetail: "#c9a84c",
            pattern: "leather"
        },
        sizes: [39, 40, 41, 42, 43, 44],
        description: "หนัง kangaroo ระดับพรีเมียม สัมผัสนุ่มลื่น ดีไซน์คลาสสิก",
        inStock: true,
        featured: false
    },
    {
        id: 18,
        name: "Mizuno Alpha Elite FG",
        brand: "Mizuno",
        price: 6290,
        originalPrice: null,
        surface: "FG",
        rating: 4.9,
        reviews: 167,
        badge: "new",
        colors: {
            upper: "#00a86b",
            upperDark: "#007a4d",
            upperLight: "#33cc88",
            sole: "#1a1a1a",
            soleDark: "#111111",
            soleHighlight: "#555",
            stud: "#d4d4d4",
            logo: "#ffffff",
            collar: "#ffffff",
            heel: "#ffffff",
            tongue: "#00a86b",
            tongueBorder: "#007a4d",
            tongueText: "#ffffff",
            laceHole: "#ffffff",
            laces: "#ffffff",
            toeDetail: "#ffffff",
            pattern: "speed"
        },
        sizes: [38, 39, 40, 41, 42, 43],
        description: "เทคโนโลยีล่าสุดจาก Mizuno น้ำหนักเบา ตอบสนองดีเยี่ยม",
        inStock: true,
        featured: false
    },
    {
        id: 19,
        name: "Nike Mercurial Vapor 15 TF",
        brand: "Nike",
        price: 4290,
        originalPrice: 5290,
        surface: "TF",
        rating: 4.6,
        reviews: 189,
        badge: "hot",
        colors: {
            upper: "#ff4444",
            upperDark: "#cc2222",
            upperLight: "#ff7777",
            sole: "#1a1a1a",
            soleDark: "#111111",
            soleHighlight: "#555",
            stud: "#888888",
            logo: "#ffffff",
            collar: "#ffffff",
            heel: "#ffffff",
            tongue: "#ff4444",
            tongueBorder: "#cc2222",
            tongueText: "#ffffff",
            laceHole: "#ffffff",
            laces: "#ffffff",
            toeDetail: "#ffffff",
            pattern: "speed"
        },
        sizes: [39, 40, 41, 42, 43, 44, 45],
        description: "ออกแบบมาเพื่อความเร็ว พื้น TF สำหรับพื้นเรียบ",
        inStock: true,
        featured: false
    },
    {
        id: 20,
        name: "Adidas X Speedportal.1 FG",
        brand: "Adidas",
        price: 6790,
        originalPrice: 7990,
        surface: "FG",
        rating: 4.8,
        reviews: 123,
        badge: "sale",
        colors: {
            upper: "#0033a0",
            upperDark: "#002280",
            upperLight: "#4466cc",
            sole: "#e63946",
            soleDark: "#b82d38",
            soleHighlight: "#ff6b6b",
            stud: "#e63946",
            logo: "#ffffff",
            collar: "#ffffff",
            heel: "#e63946",
            tongue: "#0033a0",
            tongueBorder: "#002280",
            tongueText: "#ffffff",
            laceHole: "#ffffff",
            laces: "#ffffff",
            toeDetail: "#e63946",
            pattern: "speed"
        },
        sizes: [40, 41, 42, 43, 44, 45],
        description: "ความเร็วสูงสุด ผิวสัมผัส Speedskin เบามาก กระชับเท้า",
        inStock: true,
        featured: false
    }
];

// ===== STATE =====
let cart = JSON.parse(localStorage.getItem('cart') || '[]');
let selectedSizes = [];
let selectedSurface = null;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    renderFeaturedProducts();
    renderAllProducts();
    updateCartUI();
    initScrollEffects();
});

// ===== NAVIGATION =====
function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById('section-' + section).classList.add('active');
    
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    document.querySelector(`.nav-link[data-section="${section}"]`)?.classList.add('active');
    
    document.getElementById('navLinks').classList.remove('active');
    document.getElementById('hamburger').classList.remove('active');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    if (section === 'products') {
        renderAllProducts();
    }
}

function toggleMenu() {
    document.getElementById('navLinks').classList.toggle('active');
    document.getElementById('hamburger').classList.toggle('active');
}

function toggleSearch() {
    document.getElementById('searchBar').classList.toggle('active');
    if (document.getElementById('searchBar').classList.contains('active')) {
        document.getElementById('searchInput').focus();
    }
}

function toggleFilterSidebar() {
    document.getElementById('filterSidebar').classList.toggle('active');
}

function initScrollEffects() {
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        navbar.classList.toggle('scrolled', window.scrollY > 20);
    });
}

// ===== RENDER PRODUCTS =====
function createProductCard(product) {
    const discount = product.originalPrice 
        ? Math.round((1 - product.price / product.originalPrice) * 100) 
        : 0;
    
    let badgeHTML = '';
    if (product.badge === 'sale') badgeHTML = '<span class="product-badge badge-sale">-' + discount + '%</span>';
    else if (product.badge === 'new') badgeHTML = '<span class="product-badge badge-new">NEW</span>';
    else if (product.badge === 'hot') badgeHTML = '<span class="product-badge badge-hot">HOT</span>';
    
    const stars = getStarsHTML(product.rating);
    const priceHTML = product.originalPrice
        ? `<span class="price-current">฿${product.price.toLocaleString()}</span><span class="price-original">฿${product.originalPrice.toLocaleString()}</span>`
        : `<span class="price-current">฿${product.price.toLocaleString()}</span>`;
    
    const sizeTags = product.sizes.map(s => `<span class="size-tag">${s}</span>`).join('');
    const shoeSVG = getShoeSVG(product);

    return `
        <div class="product-card" data-id="${product.id}">
            ${badgeHTML}
            <div class="product-img">
                ${shoeSVG}
                <div class="product-actions">
                    <button class="product-action-btn" onclick="event.stopPropagation(); openQuickView(${product.id})" title="ดูรายละเอียด">&#128065;</button>
                    <button class="product-action-btn" onclick="event.stopPropagation(); quickAddToCart(${product.id})" title="เพิ่มลงตะกร้า">&#128722;</button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-brand">${product.brand}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-surface">พื้น: ${product.surface} | ${getSurfaceName(product.surface)}</div>
                <div class="product-rating">
                    <span class="product-stars">${stars}</span>
                    <span class="product-rating-count">${product.rating} (${product.reviews})</span>
                </div>
                <div class="product-price">${priceHTML}</div>
                <div class="product-sizes">${sizeTags}</div>
            </div>
        </div>
    `;
}

function renderFeaturedProducts() {
    const featured = products.filter(p => p.featured).slice(0, 8);
    document.getElementById('featuredGrid').innerHTML = featured.map(createProductCard).join('');
}

function renderAllProducts(filteredProducts) {
    const list = filteredProducts || getFilteredProducts();
    const grid = document.getElementById('productsGrid');
    
    if (list.length === 0) {
        grid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#ccc" stroke-width="1.5">
                    <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                </svg>
                <p>ไม่พบสินค้าที่ตรงกับเงื่อนไข</p>
            </div>
        `;
    } else {
        grid.innerHTML = list.map(createProductCard).join('');
    }
    
    document.getElementById('resultCount').textContent = list.length + ' รายการ';
}

// ===== FILTERING =====
function getFilteredProducts() {
    let filtered = [...products];
    
    const brandChecks = document.querySelectorAll('.filter-group:nth-child(2) input[type="checkbox"]:checked');
    const brands = Array.from(brandChecks).map(c => c.value);
    if (brands.length > 0) {
        filtered = filtered.filter(p => brands.includes(p.brand));
    }
    
    const surfaceChecks = document.querySelectorAll('.filter-group:nth-child(3) input[type="checkbox"]:checked');
    const surfaces = Array.from(surfaceChecks).map(c => c.value);
    if (surfaces.length > 0) {
        filtered = filtered.filter(p => surfaces.includes(p.surface));
    }
    
    const maxPrice = parseInt(document.getElementById('priceRange')?.value || 10000);
    filtered = filtered.filter(p => p.price <= maxPrice);
    
    if (selectedSizes.length > 0) {
        filtered = filtered.filter(p => selectedSizes.some(s => p.sizes.includes(s)));
    }
    
    if (document.getElementById('promoFilter')?.checked) {
        filtered = filtered.filter(p => p.originalPrice !== null);
    }
    
    if (document.getElementById('stockFilter')?.checked) {
        filtered = filtered.filter(p => p.inStock);
    }
    
    const searchTerm = document.getElementById('searchInput')?.value?.toLowerCase() || '';
    if (searchTerm) {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchTerm) || 
            p.brand.toLowerCase().includes(searchTerm) ||
            p.description.toLowerCase().includes(searchTerm)
        );
    }
    
    const sort = document.getElementById('sortSelect')?.value || 'featured';
    switch (sort) {
        case 'price-low': filtered.sort((a, b) => a.price - b.price); break;
        case 'price-high': filtered.sort((a, b) => b.price - a.price); break;
        case 'name': filtered.sort((a, b) => a.name.localeCompare(b.name)); break;
        case 'rating': filtered.sort((a, b) => b.rating - a.rating); break;
        default: filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)); break;
    }
    
    return filtered;
}

function filterProducts() {
    renderAllProducts();
}

function updatePriceLabel(val) {
    document.getElementById('priceLabel').textContent = '฿' + parseInt(val).toLocaleString();
}

function toggleSize(btn) {
    const size = parseInt(btn.dataset.size);
    btn.classList.toggle('active');
    
    if (selectedSizes.includes(size)) {
        selectedSizes = selectedSizes.filter(s => s !== size);
    } else {
        selectedSizes.push(size);
    }
    filterProducts();
}

function resetFilters() {
    document.querySelectorAll('.filter-sidebar input[type="checkbox"]').forEach(c => c.checked = false);
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('priceRange').value = 10000;
    document.getElementById('priceLabel').textContent = '฿10,000';
    document.getElementById('sortSelect').value = 'featured';
    document.getElementById('searchInput').value = '';
    selectedSizes = [];
    filterProducts();
}

function filterBySurface(surface) {
    showSection('products');
    document.querySelectorAll('.filter-group:nth-child(3) input[type="checkbox"]').forEach(c => {
        c.checked = c.value === surface;
    });
    filterProducts();
}

function filterByPromo() {
    showSection('products');
    document.getElementById('promoFilter').checked = true;
    filterProducts();
}

// ===== QUICK VIEW =====
function openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const discount = product.originalPrice 
        ? Math.round((1 - product.price / product.originalPrice) * 100) 
        : 0;
    
    const stars = getStarsHTML(product.rating);
    const priceHTML = product.originalPrice
        ? `<span class="price-current">฿${product.price.toLocaleString()}</span><span class="price-original">฿${product.originalPrice.toLocaleString()}</span><span class="product-badge badge-sale" style="position:static;">ลด ${discount}%</span>`
        : `<span class="price-current">฿${product.price.toLocaleString()}</span>`;
    
    const sizeBtns = product.sizes.map(s => 
        `<button class="qv-size-btn" onclick="selectQvSize(this, ${s})">${s}</button>`
    ).join('');

    document.getElementById('quickViewBody').innerHTML = `
        <div class="qv-layout">
            <div class="qv-image">${getShoeSVG(product)}</div>
            <div class="qv-info">
                <div class="qv-brand">${product.brand}</div>
                <div class="qv-name">${product.name}</div>
                <div class="qv-rating">
                    <span class="product-stars">${stars}</span>
                    <span class="product-rating-count">${product.rating} (${product.reviews} รีวิว)</span>
                </div>
                <div class="qv-price">${priceHTML}</div>
                <p class="qv-desc">${product.description}</p>
                <div class="qv-detail"><strong>ประเภทพื้นสนาม:</strong> ${product.surface} - ${getSurfaceName(product.surface)}</div>
                <div class="qv-detail"><strong>สถานะ:</strong> ${product.inStock ? '✅ พร้อมส่ง' : '❌ สินค้าหมด'}</div>
                <div class="qv-sizes">
                    <label>เลือกไซส์</label>
                    <div class="qv-size-options" id="qvSizeOptions">${sizeBtns}</div>
                </div>
                <div class="qv-qty">
                    <label>จำนวน</label>
                    <div class="qv-qty-controls">
                        <button onclick="changeQvQty(-1)">-</button>
                        <span id="qvQty">1</span>
                        <button onclick="changeQvQty(1)">+</button>
                    </div>
                </div>
                <button class="btn btn-primary btn-full" onclick="addToCartFromQV(${product.id})" ${!product.inStock ? 'disabled' : ''}>
                    ${product.inStock ? '&#128722; เพิ่มลงตะกร้า' : 'สินค้าหมด'}
                </button>
            </div>
        </div>
    `;
    
    document.getElementById('quickViewModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeQuickView() {
    document.getElementById('quickViewModal').classList.remove('active');
    document.body.style.overflow = '';
}

let qvSelectedSize = null;
let qvQty = 1;

function selectQvSize(btn, size) {
    document.querySelectorAll('#qvSizeOptions .qv-size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    qvSelectedSize = size;
}

function changeQvQty(delta) {
    qvQty = Math.max(1, Math.min(10, qvQty + delta));
    document.getElementById('qvQty').textContent = qvQty;
}

function addToCartFromQV(productId) {
    if (!qvSelectedSize) {
        showToast('กรุณาเลือกไซส์', 'error');
        return;
    }
    addToCart(productId, qvSelectedSize, qvQty);
    closeQuickView();
    qvSelectedSize = null;
    qvQty = 1;
}

function quickAddToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    if (product.sizes.length > 0) {
        openQuickView(productId);
    }
}

// ===== CART =====
function addToCart(productId, size, qty = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingIndex = cart.findIndex(item => item.id === productId && item.size === size);
    
    if (existingIndex !== -1) {
        cart[existingIndex].qty = Math.min(10, cart[existingIndex].qty + qty);
    } else {
        cart.push({ id: productId, size, qty });
    }
    
    saveCart();
    updateCartUI();
    showToast(`เพิ่ม ${product.name} (ไซส์ ${size}) ลงตะกร้าแล้ว`, 'success');
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
}

function changeCartQty(index, delta) {
    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
        removeFromCart(index);
        return;
    }
    if (cart[index].qty > 10) cart[index].qty = 10;
    saveCart();
    updateCartUI();
}

function clearCart() {
    cart = [];
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function getCartTotal() {
    return cart.reduce((sum, item) => {
        const product = products.find(p => p.id === item.id);
        return sum + (product ? product.price * item.qty : 0);
    }, 0);
}

function updateCartUI() {
    const countEl = document.getElementById('cartCount');
    const itemsEl = document.getElementById('cartItems');
    const footerEl = document.getElementById('cartFooter');
    const totalEl = document.getElementById('cartTotal');
    
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    countEl.textContent = totalItems;
    
    if (cart.length === 0) {
        itemsEl.innerHTML = `
            <div class="cart-empty">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#ccc" stroke-width="1.5">
                    <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
                <p>ตะกร้าว่างเปล่า</p>
            </div>
        `;
        footerEl.style.display = 'none';
        return;
    }
    
    footerEl.style.display = 'block';
    
    itemsEl.innerHTML = cart.map((item, index) => {
        const product = products.find(p => p.id === item.id);
        if (!product) return '';
        return `
            <div class="cart-item">
                <div class="cart-item-img">${getShoeSVG(product)}</div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${product.name}</div>
                    <div class="cart-item-detail">${product.brand} | ไซส์ ${item.size} | ${product.surface}</div>
                    <div class="cart-item-bottom">
                        <span class="cart-item-price">฿${(product.price * item.qty).toLocaleString()}</span>
                        <div class="cart-qty">
                            <button onclick="changeCartQty(${index}, -1)">-</button>
                            <span>${item.qty}</span>
                            <button onclick="changeCartQty(${index}, 1)">+</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    totalEl.textContent = '฿' + getCartTotal().toLocaleString();
}

function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('active');
    document.getElementById('cartOverlay').classList.toggle('active');
}

// ===== CHECKOUT =====
function openCheckout() {
    if (cart.length === 0) return;
    
    toggleCart();
    
    setTimeout(() => {
        const total = getCartTotal();
        const shipping = total >= 2000 ? 0 : 100;
        
        const summaryItems = cart.map(item => {
            const product = products.find(p => p.id === item.id);
            return product ? `
                <div class="checkout-summary-row">
                    <span>${product.name} (${item.size}) x${item.qty}</span>
                    <span>฿${(product.price * item.qty).toLocaleString()}</span>
                </div>
            ` : '';
        }).join('');
        
        document.getElementById('checkoutBody').innerHTML = `
            <h2>&#128722; ดำเนินการชำระเงิน</h2>
            <div class="checkout-step">
                <h3>1. ข้อมูลการจัดส่ง</h3>
                <div class="checkout-form-row">
                    <div class="form-group">
                        <label>ชื่อ</label>
                        <input type="text" placeholder="ชื่อ" required>
                    </div>
                    <div class="form-group">
                        <label>นามสกุล</label>
                        <input type="text" placeholder="นามสกุล" required>
                    </div>
                </div>
                <div class="form-group">
                    <label>เบอร์โทรศัพท์</label>
                    <input type="tel" placeholder="0xx-xxx-xxxx" required>
                </div>
                <div class="form-group">
                    <label>อีเมล</label>
                    <input type="email" placeholder="email@example.com" required>
                </div>
                <div class="form-group">
                    <label>ที่อยู่จัดส่ง</label>
                    <textarea rows="3" placeholder="บ้านเลขที่ ซอย ถนน แขวง/ตำบล เขต/อำเภอ จังหวัด รหัสไปรษณีย์" required></textarea>
                </div>
            </div>
            <div class="checkout-step">
                <h3>2. วิธีชำระเงิน</h3>
                <div class="payment-options">
                    <label class="payment-option active">
                        <input type="radio" name="payment" value="promptpay" checked onchange="selectPayment(this)">
                        <span>&#128179; PromptPay / QR Code</span>
                    </label>
                    <label class="payment-option">
                        <input type="radio" name="payment" value="bank" onchange="selectPayment(this)">
                        <span>&#127974; โอนผ่านบัญชีธนาคาร</span>
                    </label>
                    <label class="payment-option">
                        <input type="radio" name="payment" value="credit" onchange="selectPayment(this)">
                        <span>&#128179; บัตรเครดิต / เดบิต</span>
                    </label>
                    <label class="payment-option">
                        <input type="radio" name="payment" value="cod" onchange="selectPayment(this)">
                        <span>&#128230; เก็บเงินปลายทาง (COD)</span>
                    </label>
                </div>
            </div>
            <div class="checkout-step">
                <h3>3. สรุปคำสั่งซื้อ</h3>
                <div class="checkout-summary">
                    ${summaryItems}
                    <div class="checkout-summary-row">
                        <span>ค่าจัดส่ง</span>
                        <span>${shipping === 0 ? '<span style="color:#2d6a4f;font-weight:600;">ฟรี!</span>' : '฿' + shipping}</span>
                    </div>
                    ${shipping > 0 ? '<div style="font-size:0.8rem;color:#6c757d;padding:4px 0;">สั่งซื้อเกิน ฿2,000 จัดส่งฟรี!</div>' : ''}
                    <div class="checkout-summary-row total">
                        <span>รวมทั้งหมด</span>
                        <span class="sum-price">฿${(total + shipping).toLocaleString()}</span>
                    </div>
                </div>
            </div>
            <button class="btn btn-primary btn-full" onclick="placeOrder()" style="padding:16px;font-size:1.1rem;">
                &#10003; ยืนยันคำสั่งซื้อ
            </button>
        `;
        
        document.getElementById('checkoutModal').classList.add('active');
        document.body.style.overflow = 'hidden';
    }, 300);
}

function closeCheckout() {
    document.getElementById('checkoutModal').classList.remove('active');
    document.body.style.overflow = '';
}

function selectPayment(radio) {
    document.querySelectorAll('.payment-option').forEach(o => o.classList.remove('active'));
    radio.closest('.payment-option').classList.add('active');
}

function placeOrder() {
    const orderNumber = 'FS' + Date.now().toString().slice(-8);
    const total = getCartTotal();
    const shipping = total >= 2000 ? 0 : 100;
    
    document.getElementById('checkoutBody').innerHTML = `
        <div style="text-align:center;padding:40px 20px;">
            <div style="font-size:5rem;margin-bottom:20px;">&#127881;</div>
            <h2 style="color:#2d6a4f;margin-bottom:12px;">สั่งซื้อสำเร็จ!</h2>
            <p style="color:#6c757d;font-size:1.05rem;margin-bottom:24px;">
                หมายเลขคำสั่งซื้อ: <strong style="color:#1d3557;">${orderNumber}</strong>
            </p>
            <p style="color:#6c757d;margin-bottom:8px;">เราจะส่งอีเมลยืนยันไปที่อีเมลของคุณ</p>
            <p style="color:#6c757d;margin-bottom:32px;">และทำการจัดส่งภายใน 1-3 วันทำการ</p>
            <div style="background:#f8f9fa;padding:16px;border-radius:8px;margin-bottom:24px;">
                <strong>ยอดรวม: ฿${(total + shipping).toLocaleString()}</strong>
            </div>
            <button class="btn btn-primary" onclick="completeOrder()" style="padding:14px 40px;">
                &#127968; กลับหน้าแรก
            </button>
        </div>
    `;
}

function completeOrder() {
    cart = [];
    saveCart();
    updateCartUI();
    closeCheckout();
    showSection('home');
    showToast('ขอบคุณสำหรับคำสั่งซื้อ!', 'success');
}

// ===== UTILITIES =====
function getStarsHTML(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    let stars = '';
    for (let i = 0; i < full; i++) stars += '&#9733;';
    if (half) stars += '&#9733;';
    for (let i = full + half; i < 5; i++) stars += '&#9734;';
    return stars;
}

function getSurfaceName(code) {
    const names = {
        'FG': 'หญ้าจริง',
        'AG': 'หญ้าเทียม',
        'TF': 'พื้นเรียบ',
        'IC': 'อินดอร์'
    };
    return names[code] || code;
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `${type === 'success' ? '&#10004;' : '&#9888;'} ${message}`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

function submitContact(e) {
    e.preventDefault();
    showToast('ส่งข้อความสำเร็จ! เราจะติดต่อกลับโดยเร็ว', 'success');
    e.target.reset();
}

// Close modals on overlay click
document.getElementById('quickViewModal').addEventListener('click', function(e) {
    if (e.target === this) closeQuickView();
});

document.getElementById('checkoutModal').addEventListener('click', function(e) {
    if (e.target === this) closeCheckout();
});

// Keyboard
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeQuickView();
        closeCheckout();
        if (document.getElementById('cartSidebar').classList.contains('active')) {
            toggleCart();
        }
    }
});
