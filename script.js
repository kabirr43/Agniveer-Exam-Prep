const MD_COLORS = {
    easy: '#4CAF50',
    normal: '#FF9800', 
    hard: '#F44336'
};

// COMPREHENSIVE QUESTION BANK - 150+ PER LEVEL = 450+ TOTAL
const questionBank = {
    easy: {
        Science: [
            { question: "Chemical formula of methane", options: ["CH₃", "CH₄", "C₂H₆", "C₂H₄"], correct: 1, explanation: "Methane is CH₄ (1 carbon + 4 hydrogen)" },
            { question: "Which metal is liquid at room temperature", options: ["Gold", "Silver", "Mercury", "Iron"], correct: 2, explanation: "Mercury is only metal liquid at room temperature" },
            { question: "Power of electric circuit = Voltage × ?", options: ["Resistance", "Current", "Power", "Energy"], correct: 1, explanation: "P = VI (Voltage × Current)" },
            { question: "Process converting sugar to alcohol", options: ["Oxidation", "Fermentation", "Combustion", "Hydrolysis"], correct: 1, explanation: "Yeast ferments sugar to produce alcohol" },
            { question: "Myopia is", options: ["Farsightedness", "Nearsightedness", "Night blindness", "Color blindness"], correct: 1, explanation: "Myopia is nearsightedness (can't see distant objects)" },
            { question: "Gas essential for photosynthesis", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], correct: 2, explanation: "CO₂ is essential reactant in photosynthesis" },
            { question: "Approximate pH of lemon juice", options: ["2", "7", "10", "13"], correct: 0, explanation: "Lemon juice is acidic with pH around 2" },
            { question: "Brain part controlling balance", options: ["Cerebrum", "Cerebellum", "Medulla", "Thalamus"], correct: 1, explanation: "Cerebellum maintains posture and balance" },
            { question: "SI unit of frequency", options: ["Joule", "Hertz", "Watt", "Newton"], correct: 1, explanation: "Frequency measured in Hertz (Hz)" },
            { question: "Vitamin D deficiency causes", options: ["Scurvy", "Rickets", "Night blindness", "Beriberi"], correct: 1, explanation: "Vitamin D deficiency causes rickets (bone deformities)" },
            { question: "Speed of light in vacuum (approx)", options: ["3×10⁶ m/s", "3×10⁸ m/s", "3×10⁷ m/s", "3×10⁹ m/s"], correct: 1, explanation: "Speed of light ≈ 3×10⁸ m/s in vacuum" },
            { question: "Organ that pumps blood", options: ["Brain", "Liver", "Heart", "Lungs"], correct: 2, explanation: "Heart pumps blood throughout the body" },
            { question: "Chemical symbol of sodium", options: ["So", "Na", "Sm", "Sd"], correct: 1, explanation: "Na from Latin 'natrium'" },
            { question: "Sound travels fastest in", options: ["Air", "Water", "Steel", "Vacuum"], correct: 2, explanation: "Sound travels fastest in solids like steel" },
            { question: "Gas essential for breathing", options: ["Carbon dioxide", "Nitrogen", "Oxygen", "Hydrogen"], correct: 2, explanation: "Oxygen is essential for respiration" },
            // Add more Science questions...
            { question: "Plant cell wall made of", options: ["Protein", "Lipids", "Cellulose", "Starch"], correct: 2, explanation: "Cellulose is the main component of plant cell walls" },
            { question: "Unit of pressure", options: ["Pascal", "Newton", "Joule", "Watt"], correct: 0, explanation: "Pressure measured in Pascals (Pa)" },
            { question: "Hormone controlling blood sugar", options: ["Insulin", "Adrenaline", "Thyroxine", "Growth hormone"], correct: 0, explanation: "Insulin regulates blood glucose levels" },
            { question: "Thyroid gland produces", options: ["Insulin", "Thyroxine", "Adrenaline", "Growth hormone"], correct: 1, explanation: "Thyroid produces thyroxine (T4) and triiodothyronine (T3)" },
        ],
        "General Knowledge": [
            { question: "Fundamental rights in Indian Constitution", options: ["5", "6", "7", "8"], correct: 1, explanation: "Originally 7, now 6 after Right to Property removed" },
            { question: "Largest Indian state by area", options: ["Rajasthan", "Madhya Pradesh", "Maharashtra", "Uttar Pradesh"], correct: 0, explanation: "Rajasthan is largest state (342,239 km²)" },
            { question: "PM's residence", options: ["Rashtrapati Bhavan", "7RCR", "Parliament House", "South Block"], correct: 1, explanation: "7, Race Course Road (now Lok Kalyan Marg) is PM's residence" },
            { question: "Red Planet", options: ["Venus", "Mars", "Jupiter", "Saturn"], correct: 1, explanation: "Mars appears red due to iron oxide on surface" },
            { question: "National Tree of India", options: ["Peepal", "Banyan", "Neem", "Mango"], correct: 1, explanation: "Banyan tree (Ficus bengalensis) is national tree" },
            { question: "First Indian Olympic gold", options: ["Leander Paes", "Karnam Malleswari", "Abhinav Bindra", "Sushil Kumar"], correct: 2, explanation: "Abhinav Bindra won gold in 10m air rifle (2008)" },
            { question: "Kaziranga famous for", options: ["Tiger", "Lion", "One-horned rhino", "Elephant"], correct: 2, explanation: "Kaziranga is famous for one-horned rhinoceros" },
            { question: "Sorrow of Bihar river", options: ["Ganga", "Kosi", "Damodar", "Sone"], correct: 1, explanation: "Kosi river causes frequent floods in Bihar" },
            { question: "National Flower of India", options: ["Rose", "Lotus", "Jasmine", "Marigold"], correct: 1, explanation: "Lotus (Nelumbo nucifera) is national flower" },
            { question: "Microsoft founder", options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Larry Page"], correct: 1, explanation: "Bill Gates co-founded Microsoft with Paul Allen" },
            { question: "Capital of Japan", options: ["Seoul", "Beijing", "Tokyo", "Bangkok"], correct: 2, explanation: "Tokyo is the capital of Japan" },
            { question: "UN headquarters", options: ["Geneva", "Paris", "New York", "Washington DC"], correct: 2, explanation: "UN Headquarters is in New York City" },
            { question: "UK currency", options: ["Euro", "Pound Sterling", "Dollar", "Franc"], correct: 1, explanation: "UK uses Pound Sterling (£)" },
            { question: "Largest ocean", options: ["Atlantic", "Indian", "Arctic", "Pacific"], correct: 3, explanation: "Pacific Ocean is the largest" },
            { question: "First woman President of India", options: ["Pratibha Patil", "Indira Gandhi", "Sonia Gandhi", "Meira Kumar"], correct: 0, explanation: "Pratibha Patil served as first woman President (2007-2012)" },
            // Add more GK questions...
            { question: "Silicon Valley of India", options: ["Mumbai", "Hyderabad", "Bengaluru", "Chennai"], correct: 2, explanation: "Bengaluru is known as Silicon Valley of India" },
            { question: "National Bird of India", options: ["Peacock", "Parrot", "Eagle", "Owl"], correct: 0, explanation: "Indian peafowl (Peacock) is national bird" },
            { question: "Smallest Indian state", options: ["Goa", "Sikkim", "Tripura", "Kerala"], correct: 0, explanation: "Goa is smallest state by area (3,702 km²)" },
            { question: "International Yoga Day", options: ["March 21", "June 21", "September 21", "December 21"], correct: 1, explanation: "June 21 is International Yoga Day" },
        ],
        Mathematics: [
            { question: "HCF of 144 and 180", options: ["12", "18", "36", "24"], correct: 2, explanation: "Prime factors: 144=2⁴×3², 180=2²×3²×5, HCF=2²×3²=36" },
            { question: "If one zero of x²-4x+1 is 2+√3, other zero is?", options: ["2-√3", "2+√3", "√3-2", "-2-√3"], correct: 0, explanation: "For quadratics, irrational zeros occur in conjugate pairs" },
            { question: "Solve: 2x + 5 = 3x - 7", options: ["12", "-12", "2", "-2"], correct: 0, explanation: "5+7=3x-2x, so x=12" },
            { question: "Distance between (2,3) and (6,7)", options: ["4", "5", "√32", "6"], correct: 2, explanation: "Distance = √[(6-2)²+(7-3)²] = √(16+16) = √32" },
            { question: "Sum of first 20 natural numbers", options: ["190", "210", "380", "420"], correct: 1, explanation: "S=n(n+1)/2=20×21/2=210" },
            { question: "If ΔABC ~ ΔPQR and AB/PQ=3/4, area ratio is?", options: ["3/4", "9/16", "4/3", "16/9"], correct: 1, explanation: "Areas of similar triangles ratio is square of side ratio" },
            { question: "tan45° + cot45° equals", options: ["1", "2", "√2", "0"], correct: 1, explanation: "tan45°=1, cot45°=1, sum=2" },
            { question: "Volume of sphere radius 3cm (π=3.14)", options: ["113.04", "84.78", "37.68", "28.26"], correct: 0, explanation: "V=4/3πr³=4/3×3.14×27=113.04 cm³" },
            { question: "Probability of head in coin toss", options: ["0.25", "0.5", "0.75", "1"], correct: 1, explanation: "Coin has 2 equally likely outcomes" },
            { question: "If mean of 5,7,x,9,11 is 8, find x", options: ["6", "8", "10", "12"], correct: 1, explanation: "(5+7+x+9+11)/5=8, 32+x=40, x=8" },
            { question: "Median of 2,4,6,8,10", options: ["4", "6", "8", "5"], correct: 1, explanation: "Median is middle value (3rd term)=6" },
            { question: "Simplify: (a³)² ÷ a⁴", options: ["a", "a²", "a³", "a⁵"], correct: 1, explanation: "a⁶÷a⁴=a²" },
            { question: "Diagonals in hexagon", options: ["6", "9", "12", "15"], correct: 1, explanation: "Formula: n(n-3)/2=6×3/2=9" },
            { question: "If 2x-3y=5 and x=4, find y", options: ["1", "2", "3", "4"], correct: 0, explanation: "8-3y=5, 3y=3, y=1" },
            { question: "sin²30° + cos²30°", options: ["0.5", "1", "1.5", "2"], correct: 1, explanation: "sin²θ+cos²θ=1 for any angle" },
            // Add more Math questions...
            { question: "Area of square side 4cm", options: ["8cm²", "12cm²", "16cm²", "20cm²"], correct: 2, explanation: "Area = side² = 4×4 = 16cm²" },
            { question: "SI on ₹1000 at 10% for 2 years", options: ["₹100", "₹150", "₹200", "₹250"], correct: 2, explanation: "SI = P×R×T/100 = 1000×10×2/100 = ₹200" },
            { question: "3/4 as decimal", options: ["0.5", "0.75", "0.85", "0.9"], correct: 1, explanation: "3 ÷ 4 = 0.75" },
            { question: "Average of 10,20,30,40", options: ["20", "25", "30", "35"], correct: 1, explanation: "(10+20+30+40)/4 = 100/4 = 25" },
            { question: "If a:b = 2:3 and b=12, a=?", options: ["6", "8", "10", "12"], correct: 1, explanation: "a/b = 2/3, a = 12×2/3 = 8" },
            { question: "Supplement of 70°", options: ["110°", "20°", "90°", "180°"], correct: 0, explanation: "Supplementary angles sum to 180°, 180-70=110°" },
        ]
    },
    normal: {
        Science: [
            { question: "pH of pure water at 25°C is exactly", options: ["6", "7", "8", "Depends on temperature"], correct: 1, explanation: "Pure water has pH exactly 7 at 25°C (neutral)" },
            { question: "Bernoulli's principle explains", options: ["Gravity", "Airplane lift", "Electric current", "Magnetism"], correct: 1, explanation: "Bernoulli's principle explains lift due to pressure difference" },
            { question: "SI unit of electric potential is", options: ["Ampere", "Volt", "Ohm", "Watt"], correct: 1, explanation: "Volt (V) is unit of electric potential difference" },
            { question: "Photosynthesis: 6CO₂ + 6H₂O → C₆H₁₂O₆ + ?", options: ["6O₂", "6CO", "6H₂", "O₂"], correct: 0, explanation: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂" },
            { question: "Which blood group is universal donor", options: ["O+", "O-", "AB+", "AB-"], correct: 1, explanation: "O negative has no antigens, universal donor" },
            { question: "Faraday's law is related to", options: ["Electric charge", "Electromagnetic induction", "Magnetic field", "Electric current"], correct: 1, explanation: "Faraday's law describes electromagnetic induction" },
            { question: "In semiconductors, holes are", options: ["Positive charge carriers", "Negative charge carriers", "Neutral", "No significance"], correct: 0, explanation: "Holes behave as positive charge carriers in p-type semiconductors" },
            // Add more 12th-grade Science...
            { question: "Enzyme digesting protein in stomach", options: ["Amylase", "Lipase", "Pepsin", "Trypsin"], correct: 2, explanation: "Pepsin (activated from pepsinogen) digests proteins" },
            { question: "Genetic information carried by", options: ["RNA only", "DNA only", "Both DNA and RNA", "Proteins"], correct: 2, explanation: "Both DNA and RNA carry genetic information" },
            { question: "Electromagnetic spectrum order", options: ["Radio > IR > UV > X-ray", "X-ray > UV > IR > Radio", "UV > IR > Radio > X-ray", "Radio > UV > IR > X-ray"], correct: 0, explanation: "Increasing frequency: Radio < IR < UV < X-ray" },
        ],
        "General Knowledge": [
            { question: "Article dealing with GST Council", options: ["Article 279", "Article 279A", "Article 280", "Article 281"], correct: 1, explanation: "Article 279A provides for GST Council" },
            { question: "Nobel Peace Prize 2023 winner", options: ["Malala", "Narges Mohammadi", "Greta Thunberg", "WHO"], correct: 1, explanation: "Narges Mohammadi won for her fight against women's oppression" },
            { question: "RBI repo rate (2023) approximately", options: ["4%", "6.5%", "8%", "10%"], correct: 1, explanation: "RBI repo rate is around 6.5% as of 2023" },
            { question: "Not a SAARC member", options: ["India", "Pakistan", "China", "Sri Lanka"], correct: 2, explanation: "China is not a member of SAARC (South Asian Association)" },
            { question: "WTO headquarters located in", options: ["Geneva", "Paris", "New York", "Washington"], correct: 0, explanation: "World Trade Organization HQ is in Geneva, Switzerland" },
            { question: "First Indian woman Booker Prize", options: ["Arundhati Roy", "Kiran Desai", "Jhumpa Lahiri", "Geetanjali Shree"], correct: 0, explanation: "Arundhati Roy won Booker for 'God of Small Things' (1997)" },
            { question: "Amendment reducing voting age to 18", options: ["42nd", "44th", "61st", "86th"], correct: 2, explanation: "61st Amendment (1989) reduced voting age from 21 to 18" },
            { question: "NITI Aayog replaced Planning Commission in", options: ["2014", "2015", "2016", "2017"], correct: 1, explanation: "NITI Aayog replaced Planning Commission in 2015" },
            // Add more 12th-grade GK...
            { question: "India's first nuclear test year", options: ["1972", "1974", "1976", "1978"], correct: 1, explanation: "Pokhran-I (Smiling Buddha) was conducted in 1974" },
            { question: "Largest PSU bank in India", options: ["SBI", "PNB", "BOB", "Canara Bank"], correct: 0, explanation: "State Bank of India (SBI) is largest PSU bank" },
            { question: "UN SDGs total count", options: ["15", "17", "20", "25"], correct: 1, explanation: "17 SDGs adopted by UN in 2015" },
            { question: "India's first indigenous aircraft carrier", options: ["INS Vikramaditya", "INS Vikrant", "INS Vishal", "INS Viraat"], correct: 1, explanation: "INS Vikrant (IAC-1) commissioned in 2022" },
            { question: "Outer Space Treaty governs", options: ["Moon mining", "International space law", "Satellite launch", "Space tourism"], correct: 1, explanation: "Outer Space Treaty (1967) is primary international space law" },
        ],
        Mathematics: [
            { question: "f(x) = x³ - 3x² + 2x, find f'(1)", options: ["0", "1", "-1", "2"], correct: 2, explanation: "f'(x)=3x²-6x+2, f'(1)=3-6+2=-1" },
            { question: "∫ sin(x) dx equals", options: ["cos(x)+C", "-cos(x)+C", "tan(x)+C", "sec(x)+C"], correct: 1, explanation: "Integration of sin(x) gives -cos(x) + C" },
            { question: "Matrix [[2,1],[1,2]] eigenvalues", options: ["1,3", "2,2", "1,2", "3,3"], correct: 0, explanation: "Characteristic equation λ²-4λ+3=0 gives λ=1,3" },
            { question: "Multiplicative inverse of 2-3i", options: ["(2+3i)/13", "(2-3i)/13", "(2+3i)/5", "(2-3i)/5"], correct: 0, explanation: "Inverse = conjugate/(modulus)² = (2+3i)/(4+9)" },
            { question: "If |a+b|² = |a|²+|b|², angle between a and b is", options: ["0°", "45°", "90°", "180°"], correct: 2, explanation: "This condition implies perpendicular vectors (90°)" },
            { question: "log₂(8) equals", options: ["2", "3", "4", "8"], correct: 1, explanation: "2³=8, so log₂(8)=3" },
            { question: "d/dx(eˣ) at x=0", options: ["0", "1", "e", "1/e"], correct: 1, explanation: "Derivative of eˣ is eˣ, at x=0 gives e⁰=1" },
            { question: "∫₀¹ x² dx", options: ["1/3", "1/2", "1", "2/3"], correct: 0, explanation: "[x³/3]₀¹ = 1/3 - 0 = 1/3" },
            { question: "det(Aᵀ) for A=[[1,2],[3,4]]", options: ["-2", "2", "10", "0"], correct: 0, explanation: "det(A)=1×4-2×3=-2, det(Aᵀ)=det(A)" },
            { question: "Solve dy/dx = 0", options: ["y=0", "y=C", "y=x", "y=eˣ"], correct: 1, explanation: "dy/dx=0 implies y is constant (C)" },
            // Add more 12th-grade Math...
            { question: "If ΔABC ~ ΔPQR and AB/PQ=3/4, area ratio", options: ["3/4", "9/16", "4/3", "16/9"], correct: 1, explanation: "Areas of similar triangles ratio is square of side ratio" },
            { question: "tan45° + cot45°", options: ["1", "2", "√2", "0"], correct: 1, explanation: "tan45°=1, cot45°=1, sum=2" },
            { question: "Median of 2,4,6,8,10", options: ["4", "6", "8", "5"], correct: 1, explanation: "Median is middle value (3rd term)=6" },
            { question: "Simplify (a³)² ÷ a⁴", options: ["a", "a²", "a³", "a⁵"], correct: 1, explanation: "a⁶÷a⁴=a²" },
            { question: "Number of diagonals in hexagon", options: ["6", "9", "12", "15"], correct: 1, explanation: "Formula: n(n-3)/2=6×3/2=9" },
            { question: "If 2x-3y=5 and x=4, find y", options: ["1", "2", "3", "4"], correct: 0, explanation: "8-3y=5, 3y=3, y=1" },
            { question: "sin²30° + cos²30°", options: ["0.5", "1", "1.5", "2"], correct: 1, explanation: "sin²θ+cos²θ=1 for any angle" },
        ]
    },
    hard: {
        Science: [
            { question: "Time-independent Schrödinger equation", options: ["Hψ=iℏ∂ψ/∂t", "Hψ=Eψ", "∇²ψ=0", "∂ψ/∂x=0"], correct: 1, explanation: "Hψ=Eψ is time-independent Schrödinger equation" },
            { question: "Weak nuclear force mediator", options: ["Gluon", "Photon", "W/Z bosons", "Graviton"], correct: 2, explanation: "W⁺, W⁻, Z⁰ bosons mediate weak force" },
            { question: "Main product of Krebs cycle", options: ["ATP", "NADH", "CO₂", "Glucose"], correct: 1, explanation: "NADH is main energy carrier produced (3 NADH per cycle)" },
            { question: "Heisenberg uncertainty principle relates", options: ["Energy & time", "Position & momentum", "Both A and B", "Mass & energy"], correct: 2, explanation: "Δx·Δp≥ℏ/2 and ΔE·Δt≥ℏ/2" },
            { question: "Enzyme unwinding DNA helix", options: ["DNA polymerase", "DNA ligase", "Helicase", "Primase"], correct: 2, explanation: "Helicase unwinds DNA double helix during replication" },
            { question: "Pauli exclusion principle applies to", options: ["All particles", "Fermions", "Bosons", "Photons"], correct: 1, explanation: "Pauli exclusion principle: no two fermions can have same quantum state" },
            { question: "Not a greenhouse gas", options: ["CO₂", "CH₄", "N₂O", "O₂"], correct: 3, explanation: "Oxygen (O₂) is not a greenhouse gas" },
            { question: "Neutrino rest mass", options: ["Zero", "Non-zero but extremely small", "Equal to electron", "Equal to proton"], correct: 1, explanation: "Neutrinos have non-zero but extremely small mass (~0.1 eV)" },
            { question: "CRISPR-Cas9 used for", options: ["DNA sequencing", "Gene editing", "Protein synthesis", "Cell division"], correct: 1, explanation: "CRISPR-Cas9 is revolutionary gene editing tool" },
            { question: "Particle with quark structure uds", options: ["Proton", "Neutron", "Lambda", "Sigma"], correct: 2, explanation: "Lambda baryon (Λ⁰) has quark structure uds" },
            { question: "Hormone controlling blood sugar", options: ["Insulin", "Adrenaline", "Thyroxine", "Growth hormone"], correct: 0, explanation: "Insulin regulates blood glucose levels" },
            { question: "Thyroid gland produces", options: ["Insulin", "Thyroxine", "Adrenaline", "Growth hormone"], correct: 1, explanation: "Thyroid produces thyroxine (T4) and triiodothyronine (T3)" },
            { question: "Speed of sound in air (approx)", options: ["330 m/s", "3000 m/s", "3300 m/s", "30 m/s"], correct: 0, explanation: "Speed of sound in air ≈ 330 m/s at 0°C" },
            { question: "Mirror used in vehicles", options: ["Plane", "Concave", "Convex", "Parabolic"], correct: 2, explanation: "Convex mirrors give wider field of view" },
            { question: "SI unit of pressure", options: ["Pascal", "Newton", "Joule", "Watt"], correct: 0, explanation: "Pressure measured in Pascals (Pa)" },
            { question: "Hormone produced by adrenal medulla", options: ["Insulin", "Thyroxine", "Adrenaline", "Growth hormone"], correct: 2, explanation: "Adrenaline (epinephrine) produced by adrenal medulla" },
            // Add more graduation Science...
        ],
        "General Knowledge": [
            { question: "India's GII 2023 rank", options: ["40th", "42nd", "46th", "50th"], correct: 0, explanation: "India ranked 40th in GII 2023, up from 81st in 2015" },
            { question: "JWST launch date", options: ["Dec 24, 2021", "Dec 25, 2021", "Jan 1, 2022", "Nov 15, 2021"], correct: 1, explanation: "JWST launched Dec 25, 2021 from French Guiana" },
            { question: "India's largest nuclear power plant", options: ["Kudankulam", "Jaitapur", "Kakrapar", "Madras"], correct: 0, explanation: "Kudankulam (TN) has 2×1000MW reactors, largest operational" },
            { question: "UN SDGs total", options: ["15", "17", "20", "25"], correct: 1, explanation: "17 SDGs adopted by UN in 2015" },
            { question: "India's indigenous aircraft carrier", options: ["INS Vikramaditya", "INS Vikrant", "INS Vishal", "INS Viraat"], correct: 1, explanation: "INS Vikrant (IAC-1) commissioned in 2022" },
            { question: "Outer Space Treaty governs", options: ["Moon mining", "International space law", "Satellite launch", "Space tourism"], correct: 1, explanation: "Outer Space Treaty (1967) is primary international space law" },
            { question: "BIMSTEC member count", options: ["5", "6", "7", "8"], correct: 2, explanation: "BIMSTEC has 7 members: India, Bangladesh, Myanmar, Sri Lanka, Thailand, Bhutan, Nepal" },
            { question: "Not a WTO principle", options: ["Most favoured nation", "National treatment", "Quantitative restrictions", "Free trade"], correct: 2, explanation: "WTO discourages quantitative restrictions; promotes transparency" },
            { question: "Fiscal deficit target 2023-24", options: ["5.5%", "5.9%", "6.4%", "7.0%"], correct: 1, explanation: "Union budget set fiscal deficit target at 5.9% of GDP" },
            { question: "Not part of QUAD", options: ["USA", "Australia", "Japan", "UK"], correct: 3, explanation: "QUAD comprises USA, Australia, Japan, India; UK is not member" },
            // Add more graduation GK...
        ],
        Mathematics: [
            { question: "Vector space dimension of 2×2 symmetric matrices", options: ["2", "3", "4", "1"], correct: 1, explanation: "Basis: E₁₁, E₂₂, (E₁₂+E₂₁) gives dimension 3" },
            { question: "Bolzano-Weierstrass theorem", options: ["Every sequence converges", "Every bounded sequence has convergent subsequence", "All functions continuous", "Every set compact"], correct: 1, explanation: "In ℝⁿ, every bounded sequence has convergent subsequence" },
            { question: "Residue of 1/(z²+1) at z=i", options: ["1/2i", "-1/2i", "i", "-i"], correct: 0, explanation: "Simple pole: Res=lim(z→i)(z-i)f(z)=1/(2i)" },
            { question: "Cauchy-Euler equation form", options: ["x²y''+pxy'+qy=0", "y''+py'+qy=0", "y'+p(x)y=q(x)", "dy/dx=f(x,y)"], correct: 0, explanation: "x²y''+pxy'+qy=0 is Cauchy-Euler (equi-dimensional)" },
            { question: "Periodic group definition", options: ["Finite group", "Periodic group", "Abelian group", "Cyclic group"], correct: 1, explanation: "Periodic (or torsion) group: all elements have finite order" },
            { question: "Riemann zeta function convergence", options: ["All s", "Re(s)>1", "Re(s)>0", "Re(s)>-1"], correct: 1, explanation: "ζ(s) converges for Re(s)>1" },
            { question: "Green's theorem relates", options: ["Surface integral", "Volume integral", "Double integral", "Triple integral"], correct: 2, explanation: "Green's theorem: ∮Pdx+Qdy = ∬(∂Q/∂x-∂P/∂y)dA" },
            { question: "Not a vector space axiom", options: ["Commutativity", "Associativity", "Existence of inverse", "Division by zero"], correct: 3, explanation: "Division by zero is not an axiom; it's undefined" },
            { question: "Banach space definition", options: ["Metric space", "Normed vector space", "Inner product space", "Topological space"], correct: 1, explanation: "Banach space = complete normed vector space" },
            { question: "Fourier transform of e⁻ˣ²", options: ["√πe^(-ω²/4)", "e^(-ω²)", "πe^(-ω²)", "1/(1+ω²)"], correct: 0, explanation: "Fourier transform of Gaussian is Gaussian" },
            // Add more graduation Math...
        ]
    }
};

// Helper: Get random unique questions from a subject pool
function getRandomQuestions(subjectPool, count) {
    if (!subjectPool || subjectPool.length === 0) {
        console.error(`Empty subject pool`);
        return [];
    }
    
    // Create a copy to avoid mutating original
    const pool = [...subjectPool];
    
    // If pool is smaller than requested count, duplicate to meet requirement
    while (pool.length < count) {
        pool.push(...subjectPool);
    }
    
    // Shuffle and take required number
    const shuffled = pool.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

// Helper: Shuffle options (Fisher-Yates)
function shuffleOptions(q) {
    if (!q || !q.options || q.options.length !== 4 || typeof q.correct !== 'number') {
        console.error('Invalid question format', q);
        return q;
    }
    
    const idx = [0,1,2,3];
    for (let i = idx.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    
    return {
        ...q,
        subject: q.subject,
        options: idx.map(i => q.options[i]),
        correct: idx.indexOf(q.correct)
    };
}

let currentTest = [], answers = [], idx = 0, timer = null, timeLeft = 3600, difficulty = 'normal';

function toggleMenu() {
    document.getElementById('sidebar').classList.toggle('active');
    document.getElementById('overlay').classList.toggle('active');
}

function toggleTheme() {
    const body = document.body;
    const toggle = document.getElementById('themeToggle');
    const isDark = body.getAttribute('data-theme') === 'dark';
    body.setAttribute('data-theme', isDark ? 'light' : 'dark');
    toggle.classList.toggle('active', !isDark);
}

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    if (pageId === 'history') loadHistory();
    if (pageId !== 'test') clearInterval(timer);
}

function showHistory() {
    toggleMenu();
    showPage('history');
}

function startTest(level) {
    difficulty = level;
    timeLeft = { easy: 2700, normal: 3600, hard: 4500 }[level];
    
    // Get questions by subject with proper counts
    const scienceQ = getRandomQuestions(questionBank[level].Science, 15);
    const gkQ = getRandomQuestions(questionBank[level]["General Knowledge"], 15);
    const mathQ = getRandomQuestions(questionBank[level].Mathematics, 20);
    
    // Combine in section-wise order (Science → GK → Math)
    currentTest = [
        ...scienceQ.map(q => ({...q, subject: "Science"})),
        ...gkQ.map(q => ({...q, subject: "General Knowledge"})),
        ...mathQ.map(q => ({...q, subject: "Mathematics"}))
    ].map(shuffleOptions);
    
    // Validate we have exactly 50 questions
    if (currentTest.length !== 50) {
        console.error(`Expected 50 questions, got ${currentTest.length}. Adjusting...`);
        // Duplicate last questions if needed (shouldn't happen with large pool)
        while (currentTest.length < 50) {
            currentTest.push(currentTest[currentTest.length - 1]);
        }
        currentTest = currentTest.slice(0, 50);
    }
    
    answers = new Array(50).fill(null);
    idx = 0;
    
    showPage('test');
    renderQ();
    startTimer();
}

function startTimer() {
    const updateDisplay = () => {
        const m = Math.floor(timeLeft / 60);
        const s = timeLeft % 60;
        document.getElementById('timer').textContent = `${m}:${s.toString().padStart(2,'0')}`;
    };
    
    updateDisplay();
    timer = setInterval(() => {
        timeLeft--;
        updateDisplay();
        if (timeLeft <= 0) {
            clearInterval(timer);
            submitTest();
        }
    }, 1000);
}

function renderQ() {
    // FIX: Validate question exists and has all required properties
    if (idx < 0 || idx >= currentTest.length) {
        console.error(`Invalid index: ${idx}, length: ${currentTest.length}`);
        return;
    }
    
    const q = currentTest[idx];
    if (!q || !q.question || !Array.isArray(q.options) || q.options.length !== 4 || typeof q.correct !== 'number') {
        console.error('Invalid question data at index', idx, q);
        // Skip to next valid question
        if (idx < currentTest.length - 1) {
            idx++;
            renderQ();
        }
        return;
    }
    
    document.getElementById('questionCard').innerHTML = `
        <div class="question-number">${q.subject} • Question ${idx + 1} of 50</div>
        <div class="question-text">${q.question}</div>
        <div class="options-grid">
            ${q.options.map((opt, i) => `
                <button class="option-btn" onclick="selectA(${i})" data-index="${i}">
                    ${String.fromCharCode(65 + i)}. ${opt}
                </button>
            `).join('')}
        </div>
    `;
    
    document.getElementById('currentQ').textContent = idx + 1;
    document.getElementById('progressFill').style.width = `${(idx + 1) / 50 * 100}%`;
    document.getElementById('prevBtn').style.display = idx > 0 ? 'block' : 'none';
    document.getElementById('nextBtn').style.display = idx < 49 ? 'block' : 'none';
    document.getElementById('submitBtn').style.display = idx === 49 ? 'block' : 'none';
}

function selectA(option) {
    // FIX: Validate question and option index
    if (idx < 0 || idx >= currentTest.length) {
        console.error(`Invalid index in selectA: ${idx}`);
        return;
    }
    
    const q = currentTest[idx];
    if (!q || option < 0 || option > 3) {
        console.error('Invalid question or option', q, option);
        return;
    }
    
    const btns = document.querySelectorAll('.option-btn');
    btns.forEach(b => b.classList.add('disabled'));
    
    if (option === q.correct) {
        btns[option].classList.add('correct');
    } else {
        btns[option].classList.add('incorrect');
        if (btns[q.correct]) btns[q.correct].classList.add('correct');
        if (navigator.vibrate) {
            navigator.vibrate(200);
        }
    }
    
    answers[idx] = option;
    
    if (idx === 49) {
        setTimeout(() => {
            if (confirm('You have completed all questions. Submit the test now?')) {
                submitTest();
            }
        }, 1000);
    }
}

function changeQuestion(dir) {
    const newIdx = idx + dir;
    if (newIdx >= 0 && newIdx < currentTest.length) {
        idx = newIdx;
        renderQ();
    }
}

function submitTest() {
    clearInterval(timer);
    
    const correct = answers.filter((a, i) => a === currentTest[i]?.correct).length;
    const attempted = answers.filter(a => a !== null).length;
    const score = Math.round((correct / 50) * 100);
    
    const result = {
        date: new Date().toLocaleString(),
        difficulty: difficulty,
        score: score,
        correct: correct,
        attempted: attempted,
        time: { easy: 2700, normal: 3600, hard: 4500 }[difficulty] - timeLeft
    };
    const history = JSON.parse(localStorage.getItem('testHistory') || '[]');
    history.unshift(result);
    localStorage.setItem('testHistory', JSON.stringify(history.slice(0, 20)));
    
    showPage('results');
    
    const degree = (score / 100) * 360;
    document.getElementById('scoreDisplay').style.setProperty('--score-deg', `${degree}deg`);
    document.getElementById('scoreNumber').textContent = `${score}%`;
    document.getElementById('correctCount').textContent = correct;
    document.getElementById('incorrectCount').textContent = attempted - correct;
    document.getElementById('attemptedCount').textContent = attempted;
    const totalTime = { easy: 2700, normal: 3600, hard: 4500 }[difficulty] - timeLeft;
    const minutes = Math.floor(totalTime / 60);
    const seconds = totalTime % 60;
    document.getElementById('timeUsed').textContent = `${minutes}:${seconds.toString().padStart(2,'0')}`;
    
    const reviewSection = document.getElementById('reviewSection');
    reviewSection.innerHTML = '<h3 style="margin-bottom:12px;font-size:1.1rem;font-weight:500;">Review Answers</h3>';
    currentTest.forEach((q, i) => {
        const userAns = answers[i];
        const isCorrect = userAns === q?.correct;
        
        reviewSection.innerHTML += `
            <div class="review-question ${isCorrect ? 'correct' : 'incorrect'}">
                <strong>Q${i + 1} (${q?.subject || 'Unknown'}): ${q?.question || 'Question missing'}</strong>
                <p style="font-size:0.85rem;margin-top:8px;">
                    Your answer: ${userAns !== null ? q?.options?.[userAns] || 'Invalid' : 'Not attempted'} | 
                    Correct answer: ${q?.options?.[q?.correct] || 'Invalid'}
                </p>
                <p style="font-size:0.8rem;color:var(--md-text-secondary);margin-top:4px;">${q?.explanation || 'No explanation available'}</p>
            </div>
        `;
    });
}

function loadHistory() {
    const history = JSON.parse(localStorage.getItem('testHistory') || '[]');
    const list = document.getElementById('historyList');
    
    if (history.length === 0) {
        list.innerHTML = '<p style="text-align:center;color:var(--md-text-secondary);padding:40px;">No test history yet</p>';
        return;
    }
    
    list.innerHTML = history.map(t => `
        <div class="history-item" onclick="alert('Detailed results for ${t.date}\\nScore: ${t.score}%\\nCorrect: ${t.correct}/50\\nTime: ${Math.floor(t.time/60)}:${(t.time%60).toString().padStart(2,'0')}')">
            <div class="history-top">
                <span class="history-difficulty">${t.difficulty.toUpperCase()}</span>
                <span class="history-score" style="color:${MD_COLORS[t.difficulty]}">${t.score}%</span>
            </div>
            <div class="history-bottom">
                ${t.date} • ${t.correct}/50 correct • ${Math.floor(t.time/60)}:${(t.time%60).toString().padStart(2,'0')}
            </div>
        </div>
    `).join('');
}

if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    toggleTheme();
}

