/**
 * Witnesses of Christ — Student Study Guide
 * Front-end data & client-side router for the Homepage and 15 Leader Profiles.
 */

const LEADERS = [
  // =========================================================================
  // FIRST PRESIDENCY (3)
  // =========================================================================
  {
    id: "oaks",
    initials: "DHO",
    name: "Dallin H. Oaks",
    role: "President of the Church",
    quorum: "First Presidency",
    called: "Sustained as an Apostle April 7, 1984",
    background: "Former Utah Supreme Court Justice, President of Brigham Young University, and law professor.",
    shortSummary: "Known for clear, principled teachings on the Constitution, religious freedom, family covenants, and the Plan of Salvation.",
    bio: "President Dallin H. Oaks was born in Provo, Utah, and earned a law degree from the University of Chicago. Before his call to the Quorum of the Twelve Apostles in 1984, he served as president of Brigham Young University and as a justice on the Utah Supreme Court. His ministry emphasizes discipleship of Jesus Christ, eternal covenants, and standing steadfast for truth.",
    timeline: [
      { label: "Born", detail: "August 12, 1932, in Provo, Utah" },
      { label: "Married", detail: "June Dixon in 1952 (passed away July 21, 1998); married Kristen M. McMain in the Salt Lake Temple on August 25, 2000" },
      { label: "Where They Studied", detail: "Brigham Young University (BA, 1954) and University of Chicago Law School (JD, 1957)" },
      { label: "Mission", detail: "Served as a stake mission president in Chicago (1962) rather than a traditional proselyting youth mission" },
      { label: "Called as an Apostle", detail: "Sustained April 7, 1984 (ordained May 3, 1984)" },
      { label: "Called as Prophet", detail: "Set apart as President of The Church of Jesus Christ of Latter-day Saints on October 14, 2025" }
    ],
    officialBioUrl: "https://www.churchofjesuschrist.org/learn/dallin-h-oaks?lang=eng",
    officialTalksUrl: "https://www.churchofjesuschrist.org/study/general-conference/speakers/dallin-h-oaks?lang=eng",
    quote: "In all our relationships and dealings with others, we must follow the Savior’s teaching to love one another.",
    talks: [
      {
        title: "Following Christ",
        occasion: "General Conference",
        summary: "Explains how discipleship of Jesus Christ shapes how we treat neighbors, resolve differences, and keep covenants.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2024/10/18oaks?lang=eng"
      },
      {
        title: "Kingdoms of Glory",
        occasion: "October 2023 General Conference",
        summary: "Clarifies the loving design of Heavenly Father’s Plan of Salvation and how Jesus Christ makes exaltation possible.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2023/10/17oaks?lang=eng"
      }
    ]
  },
  {
    id: "eyring",
    initials: "HBE",
    name: "Henry B. Eyring",
    role: "First Counselor in the First Presidency",
    quorum: "First Presidency",
    called: "Sustained as an Apostle April 1, 1995",
    background: "Former business professor at Stanford, President of Ricks College, and Commissioner of Church Education.",
    shortSummary: "Teaches tenderly about recognizing the hand of the Lord daily, temple covenants, and spiritual preparation.",
    bio: "President Henry B. Eyring was born in Princeton, New Jersey, and earned a doctorate in business administration from Harvard University. He served as president of Ricks College (now BYU–Idaho) and Presiding Bishop before being called to the Quorum of the Twelve Apostles in 1995. His messages frequently highlight gratitude, family unity, and personal revelation.",
    timeline: [
      { label: "Born", detail: "May 31, 1933, in Princeton, New Jersey" },
      { label: "Married", detail: "Kathleen Johnson in 1962 (passed away October 15, 2023)" },
      { label: "Where They Studied", detail: "University of Utah (BS in physics, 1955) and Harvard Business School (MBA, DBA)" },
      { label: "Mission", detail: "Served as a district missionary in New Mexico while stationed with the U.S. Air Force" },
      { label: "Called as an Apostle", detail: "Sustained April 1, 1995 (ordained April 6, 1995)" },
      { label: "Called as Prophet", detail: "Not applicable (serves as First Counselor in the First Presidency, set apart October 14, 2025)" }
    ],
    officialBioUrl: "https://www.churchofjesuschrist.org/learn/henry-b-eyring?lang=eng",
    officialTalksUrl: "https://www.churchofjesuschrist.org/study/general-conference/speakers/henry-b-eyring?lang=eng",
    quote: "When we record the ways we see the hand of God in our lives, our faith and gratitude grow.",
    talks: [
      {
        title: "Simple, Personal Principles",
        occasion: "General Conference",
        summary: "Invites disciples to anchor their daily lives in simple, consistent habits of prayer, scripture study, and service.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2024/10/47eyring?lang=eng"
      },
      {
        title: "O Remember, Remember",
        occasion: "October 2007 General Conference",
        summary: "A classic invitation to recognize and write down daily evidences of Heavenly Father’s love and guidance.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2007/10/o-remember-remember?lang=eng"
      }
    ]
  },
  {
    id: "christofferson",
    initials: "DTC",
    name: "D. Todd Christofferson",
    role: "Second Counselor in the First Presidency",
    quorum: "First Presidency",
    called: "Sustained as an Apostle April 5, 2008",
    background: "Former corporate attorney, federal law clerk during Watergate, and member of the Presidency of the Seventy.",
    shortSummary: "Emphasizes justification and sanctification through Christ’s grace, moral agency, and covenant belonging.",
    bio: "President D. Todd Christofferson was born in American Fork, Utah, graduated from Brigham Young University, and earned his law degree from Duke University. After a distinguished legal career in banking and corporate law, he served as a General Authority Seventy before his call to the Quorum of the Twelve Apostles in 2008.",
    timeline: [
      { label: "Born", detail: "January 24, 1945, in American Fork, Utah" },
      { label: "Married", detail: "Katherine Jacob in the Salt Lake Temple on May 28, 1968" },
      { label: "Where They Studied", detail: "Brigham Young University (BA, 1969) and Duke University School of Law (JD, 1972)" },
      { label: "Mission", detail: "Served a full-time mission in Argentina as a young man" },
      { label: "Called as an Apostle", detail: "Sustained April 5, 2008 (ordained April 10, 2008)" },
      { label: "Called as Prophet", detail: "Not applicable (serves as Second Counselor in the First Presidency, set apart October 14, 2025)" }
    ],
    officialBioUrl: "https://www.churchofjesuschrist.org/learn/d-todd-christofferson?lang=eng",
    officialTalksUrl: "https://www.churchofjesuschrist.org/study/general-conference/speakers/d-todd-christofferson?lang=eng",
    quote: "The grace of Christ is real, affording both forgiveness and transformation to the repentant soul.",
    talks: [
      {
        title: "Burying Our Weapons of Rebellion",
        occasion: "October 2024 General Conference",
        summary: "Examines wholehearted conversion and surrendering pride so the Savior can change our hearts.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2024/10/14christofferson?lang=eng"
      },
      {
        title: "Justification and Sanctification",
        occasion: "General Conference",
        summary: "Teaches clearly how Christ’s Atonement both pardons sin and refines our character over time.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2001/04/justification-and-sanctification?lang=eng"
      }
    ]
  },

  // =========================================================================
  // QUORUM OF THE TWELVE APOSTLES (12)
  // =========================================================================
  {
    id: "holland",
    initials: "JRH",
    name: "Jeffrey R. Holland",
    role: "President of the Quorum of the Twelve Apostles",
    quorum: "Quorum of the Twelve Apostles",
    called: "Sustained as an Apostle June 23, 1994",
    background: "Former President of Brigham Young University, Commissioner of Church Education, and Yale PhD in American Studies.",
    shortSummary: "Bears passionate, literary witness of Jesus Christ’s redeeming love, hope in trials, and the Book of Mormon.",
    bio: "President Jeffrey R. Holland was born in St. George, Utah, and earned master’s and doctoral degrees in American Studies from Yale University. Before his call to the Quorum of the Twelve Apostles in 1994, he served as Dean of Religious Education at BYU, Commissioner of Church Education, and the ninth president of Brigham Young University.",
    timeline: [
      { label: "Born", detail: "December 3, 1940, in St. George, Utah" },
      { label: "Married", detail: "Patricia Terry in the St. George Utah Temple on June 7, 1963 (passed away July 20, 2023)" },
      { label: "Where They Studied", detail: "Dixie College, Brigham Young University (BA, MA), and Yale University (MA, PhD in American Studies, 1972)" },
      { label: "Mission", detail: "Served as a full-time missionary in the British Mission" },
      { label: "Called as an Apostle", detail: "Sustained and ordained June 23, 1994" },
      { label: "Called as Prophet", detail: "Not applicable (served as President of the Quorum of the Twelve Apostles from October 2025 until his passing on December 27, 2025)" }
    ],
    officialBioUrl: "https://www.churchofjesuschrist.org/learn/jeffrey-r-holland?lang=eng",
    officialTalksUrl: "https://www.churchofjesuschrist.org/study/general-conference/speakers/jeffrey-r-holland?lang=eng",
    quote: "However late you think you are, however many chances you think you have missed, you have not traveled beyond the reach of divine love.",
    talks: [
      {
        title: "I Am He",
        occasion: "October 2024 General Conference",
        summary: "A moving testimony of the Savior’s identity, mercy, and steadfast presence in every season of life.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2024/10/13holland?lang=eng"
      },
      {
        title: "The Laborers in the Vineyard",
        occasion: "April 2012 General Conference",
        summary: "Reassures anyone who feels discouraged or behind that God’s grace is generous and never too late.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2012/04/the-laborers-in-the-vineyard?lang=eng"
      }
    ]
  },
  {
    id: "uchtdorf",
    initials: "DFU",
    name: "Dieter F. Uchtdorf",
    role: "Acting President of the Quorum of the Twelve Apostles",
    quorum: "Quorum of the Twelve Apostles",
    called: "Sustained as an Apostle October 2, 2004",
    background: "Former Lufthansa chief pilot and Senior Vice President of Flight Operations; served in the First Presidency (2008–2018).",
    shortSummary: "Shares hopeful, practical counsel on grace, creative discipleship, avoiding perfectionism, and trusting God’s guidance.",
    bio: "Elder Dieter F. Uchtdorf was born in Ostrava, Czechoslovakia, and grew up in Germany. He served as a fighter pilot and later as Senior Vice President of Flight Operations and Chief Pilot for Lufthansa German Airlines. Called to the Quorum of the Twelve Apostles in 2004, he also served for ten years as Second Counselor in the First Presidency.",
    timeline: [
      { label: "Born", detail: "November 6, 1940, in Ostrava (Mährisch-Ostrau)" },
      { label: "Married", detail: "Harriet Reich in the Bern Switzerland Temple on December 14, 1962" },
      { label: "Where They Studied", detail: "Studied engineering in Germany and earned an MBA from the International Institute for Management Development (IMD)" },
      { label: "Mission", detail: "Served in the German Air Force and commercial aviation rather than a formal proselyting mission" },
      { label: "Called as an Apostle", detail: "Sustained October 2, 2004 (ordained October 7, 2004)" },
      { label: "Called as Prophet", detail: "Not applicable (serves as Acting President of the Quorum of the Twelve Apostles, set apart January 8, 2026)" }
    ],
    officialBioUrl: "https://www.churchofjesuschrist.org/learn/dieter-f-uchtdorf?lang=eng",
    officialTalksUrl: "https://www.churchofjesuschrist.org/study/general-conference/speakers/dieter-f-uchtdorf?lang=eng",
    quote: "God does not expect you to be perfect right now; He asks that you keep moving forward toward the light.",
    talks: [
      {
        title: "Nourish the Roots, and the Branches Will Grow",
        occasion: "October 2024 General Conference",
        summary: "Reminds us to anchor our daily habits in Jesus Christ so that spiritual strength grows naturally.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2024/10/51uchtdorf?lang=eng"
      },
      {
        title: "The Gift of Grace",
        occasion: "April 2015 General Conference",
        summary: "Explains how Christ’s grace empowers our efforts and opens the doors of heaven.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2015/04/the-gift-of-grace?lang=eng"
      }
    ]
  },
  {
    id: "bednar",
    initials: "DAB",
    name: "David A. Bednar",
    role: "Member of the Quorum of the Twelve Apostles",
    quorum: "Quorum of the Twelve Apostles",
    called: "Sustained as an Apostle October 2, 2004",
    background: "Former President of BYU–Idaho and professor of organizational behavior with a PhD from Purdue University.",
    shortSummary: "Focuses on acting in faith, the enabling power of the Atonement, personal revelation, and gospel patterns.",
    bio: "Elder David A. Bednar was born in Oakland, California, and earned a PhD in organizational behavior from Purdue University. He taught at Texas Tech University and the University of Arkansas before serving as president of Ricks College and overseeing its transition to Brigham Young University–Idaho. He was called to the Quorum of the Twelve Apostles in 2004.",
    timeline: [
      { label: "Born", detail: "June 15, 1952, in Oakland, California" },
      { label: "Married", detail: "Susan Kae Robinson in the Salt Lake Temple on March 20, 1975" },
      { label: "Where They Studied", detail: "Brigham Young University (BA, 1976; MA, 1977) and Purdue University (PhD, 1980)" },
      { label: "Mission", detail: "Served a full-time mission in Southern Germany" },
      { label: "Called as an Apostle", detail: "Sustained October 2, 2004 (ordained October 7, 2004)" },
      { label: "Called as Prophet", detail: "Not applicable (serves in the Quorum of the Twelve Apostles)" }
    ],
    officialBioUrl: "https://www.churchofjesuschrist.org/learn/david-a-bednar?lang=eng",
    officialTalksUrl: "https://www.churchofjesuschrist.org/study/general-conference/speakers/david-a-bednar?lang=eng",
    quote: "True faith is focused in and on the Lord Jesus Christ and always leads to righteous action.",
    talks: [
      {
        title: "In the Space of Not Many Years",
        occasion: "October 2024 General Conference",
        summary: "Warns against spiritual pride and invites humble, consistent devotion to the Lord.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2024/10/25bednar?lang=eng"
      },
      {
        title: "In the Strength of the Lord",
        occasion: "October 2004 General Conference",
        summary: "Teaches how the enabling power of Christ’s Atonement helps us do and become more than we could on our own.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2004/10/in-the-strength-of-the-lord?lang=eng"
      }
    ]
  },
  {
    id: "cook",
    initials: "QLC",
    name: "Quentin L. Cook",
    role: "Member of the Quorum of the Twelve Apostles",
    quorum: "Quorum of the Twelve Apostles",
    called: "Sustained as an Apostle October 6, 2007",
    background: "Former healthcare executive, managing partner of a Bay Area law firm, and Stanford Law graduate.",
    shortSummary: "Teaches about living by faith rather than fear, temple blessings, and gathering Israel on both sides of the veil.",
    bio: "Elder Quentin L. Cook was born in Logan, Utah, earned a political science degree from Utah State University, and received a Juris Doctor degree from Stanford University. He practiced corporate law and served as CEO of a major California healthcare system before his call to the Seventy and later to the Quorum of the Twelve Apostles in 2007.",
    timeline: [
      { label: "Born", detail: "September 8, 1940, in Logan, Utah" },
      { label: "Married", detail: "Mary Gaddie in the Logan Utah Temple on November 30, 1962" },
      { label: "Where They Studied", detail: "Utah State University (BS) and Stanford University Law School (JD)" },
      { label: "Mission", detail: "Served a full-time mission in the British Mission (1960–1962)" },
      { label: "Called as an Apostle", detail: "Sustained and ordained October 6, 2007" },
      { label: "Called as Prophet", detail: "Not applicable (serves in the Quorum of the Twelve Apostles)" }
    ],
    officialBioUrl: "https://www.churchofjesuschrist.org/learn/quentin-l-cook?lang=eng",
    officialTalksUrl: "https://www.churchofjesuschrist.org/study/general-conference/speakers/quentin-l-cook?lang=eng",
    quote: "Wherefore, be of good cheer, and do not fear, for I the Lord am with you, and will stand by you.",
    talks: [
      {
        title: "Sacred Scriptures—the Foundations of Faith",
        occasion: "October 2024 General Conference",
        summary: "Highlights how daily scripture study anchors our testimony of Jesus Christ in uncertain times.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2024/10/35cook?lang=eng"
      },
      {
        title: "Live by Faith and Not by Fear",
        occasion: "October 2007 General Conference",
        summary: "His first address as an Apostle, encouraging trust in the Lord when facing intimidating responsibilities.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2007/10/live-by-faith-and-not-by-fear?lang=eng"
      }
    ]
  },
  {
    id: "andersen",
    initials: "NLA",
    name: "Neil L. Andersen",
    role: "Member of the Quorum of the Twelve Apostles",
    quorum: "Quorum of the Twelve Apostles",
    called: "Sustained as an Apostle April 4, 2009",
    background: "Former advertising and healthcare executive with an MBA from Harvard Business School; served in Europe and Brazil.",
    shortSummary: "Focuses on building unshakable faith in Jesus Christ, the Savior’s triumph over the world, and spiritual resilience.",
    bio: "Elder Neil L. Andersen was born in Logan, Utah, and raised in Pocatello, Idaho. After graduating from BYU and earning an MBA from Harvard Business School, he worked in advertising and healthcare administration in Tampa, Florida. He served in the Seventy in Europe, Brazil, and North America before being called to the Quorum of the Twelve Apostles in 2009.",
    timeline: [
      { label: "Born", detail: "August 9, 1951, in Logan, Utah" },
      { label: "Married", detail: "Kathy Williams in the Salt Lake Temple on March 20, 1975" },
      { label: "Where They Studied", detail: "Brigham Young University (BA in economics, 1975) and Harvard Business School (MBA, 1977)" },
      { label: "Mission", detail: "Served a full-time mission in France as a young man" },
      { label: "Called as an Apostle", detail: "Sustained April 4, 2009 (ordained April 9, 2009)" },
      { label: "Called as Prophet", detail: "Not applicable (serves in the Quorum of the Twelve Apostles)" }
    ],
    officialBioUrl: "https://www.churchofjesuschrist.org/learn/neil-l-andersen?lang=eng",
    officialTalksUrl: "https://www.churchofjesuschrist.org/study/general-conference/speakers/neil-l-andersen?lang=eng",
    quote: "The Savior’s triumph over the world is a quiet certainty for all who center their lives in Him.",
    talks: [
      {
        title: "The Triumph of Hope",
        occasion: "October 2024 General Conference",
        summary: "Teaches how hope in Jesus Christ brings steady confidence even amid personal and global trials.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2024/10/11andersen?lang=eng"
      },
      {
        title: "Whirlwinds",
        occasion: "April 2014 General Conference",
        summary: "Counsels young adults to build deep spiritual foundations that withstand cultural and personal storms.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2014/04/spiritual-whirlwinds?lang=eng"
      }
    ]
  },
  {
    id: "rasband",
    initials: "RAR",
    name: "Ronald A. Rasband",
    role: "Member of the Quorum of the Twelve Apostles",
    quorum: "Quorum of the Twelve Apostles",
    called: "Sustained as an Apostle October 3, 2015",
    background: "Former president and COO of Huntsman Chemical Corporation and Senior President of the Seventy.",
    shortSummary: "Emphasizes divine design in our lives, responding promptly to the Holy Ghost, and standing by prophetic counsel.",
    bio: "Elder Ronald A. Rasband was born in Salt Lake City, Utah, and attended the University of Utah before rising to become president and chief operating officer of Huntsman Chemical Corporation. After serving as a mission president in New York and for fifteen years in the Seventy, he was called to the Quorum of the Twelve Apostles in 2015.",
    timeline: [
      { label: "Born", detail: "February 6, 1951, in Salt Lake City, Utah" },
      { label: "Married", detail: "Melanie Twitchell in 1973" },
      { label: "Where They Studied", detail: "University of Utah" },
      { label: "Mission", detail: "Served a full-time mission in the Eastern States Mission (New York area)" },
      { label: "Called as an Apostle", detail: "Sustained and ordained October 3, 2015" },
      { label: "Called as Prophet", detail: "Not applicable (serves in the Quorum of the Twelve Apostles)" }
    ],
    officialBioUrl: "https://www.churchofjesuschrist.org/learn/ronald-a-rasband?lang=eng",
    officialTalksUrl: "https://www.churchofjesuschrist.org/study/general-conference/speakers/ronald-a-rasband?lang=eng",
    quote: "Our Heavenly Father’s hand is in the details of our lives; it is not by chance, but by divine design.",
    talks: [
      {
        title: "Behold I Am the Light Which Ye Shall Hold Up",
        occasion: "October 2024 General Conference",
        summary: "Encourages disciples to reflect the light of Jesus Christ with courage, kindness, and clarity.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2024/10/41rasband?lang=eng"
      },
      {
        title: "By Divine Design",
        occasion: "October 2017 General Conference",
        summary: "Shares how the Lord orchestrates meaningful connections when we stay attentive to the Spirit.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2017/10/by-divine-design?lang=eng"
      }
    ]
  },
  {
    id: "stevenson",
    initials: "GES",
    name: "Gary E. Stevenson",
    role: "Member of the Quorum of the Twelve Apostles",
    quorum: "Quorum of the Twelve Apostles",
    called: "Sustained as an Apostle October 3, 2015",
    background: "Co-founder of ICON Health & Fitness, former Japan Nagoya Mission President, and former Presiding Bishop.",
    shortSummary: "Teaches clearly about the promptings of the Holy Ghost, loving and sharing the gospel, and Christ-centered Easter worship.",
    bio: "Elder Gary E. Stevenson was born in Ogden, Utah, and earned a business administration degree from Utah State University. He co-founded an international fitness equipment company and served as Presiding Bishop of the Church from 2012 to 2015 prior to his call to the Quorum of the Twelve Apostles.",
    timeline: [
      { label: "Born", detail: "August 6, 1955, in Ogden, Utah" },
      { label: "Married", detail: "Lesa Jean Higley in the Idaho Falls Idaho Temple in April 1979" },
      { label: "Where They Studied", detail: "Utah State University (BS in business administration)" },
      { label: "Mission", detail: "Served as a full-time missionary in Japan as a young man" },
      { label: "Called as an Apostle", detail: "Sustained and ordained October 3, 2015" },
      { label: "Called as Prophet", detail: "Not applicable (serves in the Quorum of the Twelve Apostles)" }
    ],
    officialBioUrl: "https://www.churchofjesuschrist.org/learn/gary-e-stevenson?lang=eng",
    officialTalksUrl: "https://www.churchofjesuschrist.org/study/general-conference/speakers/gary-e-stevenson?lang=eng",
    quote: "As we invite the Holy Ghost into our daily routines, our capacity to feel and share the Savior’s love expands.",
    talks: [
      {
        title: "Days Never to Be Forgotten",
        occasion: "October 2024 General Conference",
        summary: "Highlights pivotal spiritual milestones and how remembrance strengthens our testimony of Christ.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2024/10/21stevenson?lang=eng"
      },
      {
        title: "Promptings of the Spirit",
        occasion: "October 2023 General Conference",
        summary: "Offers four practical guiding principles for recognizing and trusting personal revelation.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2023/10/25stevenson?lang=eng"
      }
    ]
  },
  {
    id: "renlund",
    initials: "DGR",
    name: "Dale G. Renlund",
    role: "Member of the Quorum of the Twelve Apostles",
    quorum: "Quorum of the Twelve Apostles",
    called: "Sustained as an Apostle October 3, 2015",
    background: "Former cardiologist, medical director of the Utah Transplantation Affiliated Hospitals cardiac transplant program, and professor of medicine.",
    shortSummary: "Uses vivid medical and maritime metaphors to teach about Christ’s healing mercy, covenants, and overcoming bitterness.",
    bio: "Elder Dale G. Renlund was born in Salt Lake City, Utah, and grew up speaking Swedish and English in Europe. He earned his medical degree at the University of Utah, trained at Johns Hopkins Hospital, and led a major cardiac transplant program before being called to the Seventy and later to the Quorum of the Twelve Apostles in 2015.",
    timeline: [
      { label: "Born", detail: "November 13, 1952, in Salt Lake City, Utah" },
      { label: "Married", detail: "Ruth Lybbert in the Salt Lake Temple in 1977" },
      { label: "Where They Studied", detail: "University of Utah (BA in chemistry; MD, 1980) and Johns Hopkins University / Hospital (medical residency)" },
      { label: "Mission", detail: "Served a full-time mission in Sweden" },
      { label: "Called as an Apostle", detail: "Sustained and ordained October 3, 2015" },
      { label: "Called as Prophet", detail: "Not applicable (serves in the Quorum of the Twelve Apostles)" }
    ],
    officialBioUrl: "https://www.churchofjesuschrist.org/learn/dale-g-renlund?lang=eng",
    officialTalksUrl: "https://www.churchofjesuschrist.org/study/general-conference/speakers/dale-g-renlund?lang=eng",
    quote: "Jesus Christ is the ultimate source of healing, peace, and spiritual momentum in our lives.",
    talks: [
      {
        title: "“This Is My Gospel”—“This Is My Church”",
        occasion: "October 2024 General Conference",
        summary: "Connects the doctrine of Christ with how the Savior’s Church helps us progress on the covenant path.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2024/10/31renlund?lang=eng"
      },
      {
        title: "Accessing God’s Power through Covenants",
        occasion: "April 2023 General Conference",
        summary: "Uses the image of a kayak in a tidal current to illustrate how covenants carry us forward.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2023/04/23renlund?lang=eng"
      }
    ]
  },
  {
    id: "gong",
    initials: "GWG",
    name: "Gerrit W. Gong",
    role: "Member of the Quorum of the Twelve Apostles",
    quorum: "Quorum of the Twelve Apostles",
    called: "Sustained as an Apostle March 31, 2018",
    background: "Rhodes Scholar with an Oxford PhD in international relations; former U.S. State Department official and BYU assistant to the president.",
    shortSummary: "Weaves global stories, scripture, and covenant belonging together to show how each person can write their best story in Christ.",
    bio: "Elder Gerrit W. Gong was born in Redwood City, California, earned an undergraduate degree from BYU, and received master’s and doctoral degrees from Oxford University as a Rhodes Scholar. He served in senior diplomatic and academic roles before his call to the Seventy and to the Quorum of the Twelve Apostles in 2018.",
    timeline: [
      { label: "Born", detail: "December 23, 1953, in Redwood City, California" },
      { label: "Married", detail: "Susan Lindsay in the Salt Lake Temple in January 1980" },
      { label: "Where They Studied", detail: "Brigham Young University (BA) and University of Oxford as a Rhodes Scholar (MPhil, DPhil in international relations)" },
      { label: "Mission", detail: "Served a full-time mission in Taiwan" },
      { label: "Called as an Apostle", detail: "Sustained March 31, 2018 (ordained April 5, 2018)" },
      { label: "Called as Prophet", detail: "Not applicable (serves in the Quorum of the Twelve Apostles)" }
    ],
    officialBioUrl: "https://www.churchofjesuschrist.org/learn/gerrit-w-gong?lang=eng",
    officialTalksUrl: "https://www.churchofjesuschrist.org/study/general-conference/speakers/gerrit-w-gong?lang=eng",
    quote: "In Jesus Christ, each of us can discover and become our own best story.",
    talks: [
      {
        title: "Holiness to the Lord in Everyday Life",
        occasion: "October 2024 General Conference",
        summary: "Shows how ordinary daily choices and temple covenants bring holiness and joy into our routines.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2024/10/26gong?lang=eng"
      },
      {
        title: "Our Own Best Story",
        occasion: "General Conference",
        summary: "Encourages students to let Jesus Christ author hope, healing, and purpose into their life’s narrative.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2022/10/44gong?lang=eng"
      }
    ]
  },
  {
    id: "soares",
    initials: "US",
    name: "Ulisses Soares",
    role: "Member of the Quorum of the Twelve Apostles",
    quorum: "Quorum of the Twelve Apostles",
    called: "Sustained as an Apostle March 31, 2018",
    background: "First Apostle called from Latin America; former finance and administrative director in São Paulo, Brazil, with an MBA.",
    shortSummary: "Teaches warmly about covenant confidence, walking with Jesus Christ in light and truth, and active faith.",
    bio: "Elder Ulisses Soares was born in São Paulo, Brazil, earned a degree in accounting and economics, and later received an MBA. He worked in multinational corporations and as Director for Temporal Affairs in Brazil before serving as a mission president in Portugal, in the Presidency of the Seventy, and in the Quorum of the Twelve Apostles since 2018.",
    timeline: [
      { label: "Born", detail: "October 2, 1958, in São Paulo, Brazil" },
      { label: "Married", detail: "Rosana Fernandes Morgado in the São Paulo Brazil Temple in October 1982" },
      { label: "Where They Studied", detail: "Pontifical Catholic University of São Paulo (BA in accounting and economics, 1985) and National Institute of Postgraduate Study (MBA)" },
      { label: "Mission", detail: "Served a full-time mission in the Brazil Rio de Janeiro Mission as a young man" },
      { label: "Called as an Apostle", detail: "Sustained March 31, 2018 (ordained April 5, 2018)" },
      { label: "Called as Prophet", detail: "Not applicable (serves in the Quorum of the Twelve Apostles)" }
    ],
    officialBioUrl: "https://www.churchofjesuschrist.org/learn/ulisses-soares?lang=eng",
    officialTalksUrl: "https://www.churchofjesuschrist.org/study/general-conference/speakers/ulisses-soares?lang=eng",
    quote: "As we seek for light and truth in our daily lives, we walk with Jesus and receive the blessing of having Him walk with us.",
    talks: [
      {
        title: "Covenant Confidence through Jesus Christ",
        occasion: "April 2024 General Conference",
        summary: "Explains how keeping temple and baptismal covenants fills us with quiet spiritual confidence in the Savior.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2024/04/16soares?lang=eng"
      },
      {
        title: "Light and Truth",
        occasion: "BYU Devotional (Dec 6, 2022)",
        summary: "Shares three practical habits for walking with Jesus: daily Book of Mormon study, temple worship, and following living prophets.",
        url: "https://speeches.byu.edu/talks/ulisses-soares/light-and-truth/"
      }
    ]
  },
  {
    id: "kearon",
    initials: "PK",
    name: "Patrick Kearon",
    role: "Member of the Quorum of the Twelve Apostles",
    quorum: "Quorum of the Twelve Apostles",
    called: "Sustained as an Apostle December 7, 2023",
    background: "Convert to the Church from England; former international communications consultant and Senior President of the Seventy.",
    shortSummary: "Proclaims the joyful, healing reach of Jesus Christ’s Atonement and calls us to minister with compassion.",
    bio: "Elder Patrick Kearon was born in Carlisle, England, and lived in the United Kingdom and Saudi Arabia before joining the Church on Christmas Eve in 1987. He ran his own communications consultancy and served on charity and college boards prior to his service in the Seventy and his call to the Quorum of the Twelve Apostles in December 2023.",
    timeline: [
      { label: "Born", detail: "July 18, 1961, in Carlisle, England" },
      { label: "Married", detail: "Jennifer Carole Hulme in the Oakland California Temple in January 1991" },
      { label: "Where They Studied", detail: "Educated in the Middle East and the United Kingdom (boarding school in England)" },
      { label: "Mission", detail: "Joined the Church in December 1987 as a young adult; later served as a General Authority Seventy (2010) and mission leader" },
      { label: "Called as an Apostle", detail: "Called and ordained December 7, 2023" },
      { label: "Called as Prophet", detail: "Not applicable (serves in the Quorum of the Twelve Apostles)" }
    ],
    officialBioUrl: "https://www.churchofjesuschrist.org/learn/patrick-kearon?lang=eng",
    officialTalksUrl: "https://www.churchofjesuschrist.org/study/general-conference/speakers/patrick-kearon?lang=eng",
    quote: "Jesus specializes in the seemingly impossible; He came to heal the brokenhearted and lift us up.",
    talks: [
      {
        title: "Welcome to the Church of Joy",
        occasion: "October 2024 General Conference",
        summary: "Celebrates the redeeming joy of the gospel of Jesus Christ and invites everyone to share that warmth.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2024/10/23kearon?lang=eng"
      },
      {
        title: "Refuge from the Storm",
        occasion: "April 2016 General Conference",
        summary: "Calls on disciples of Christ to respond to refugees and vulnerable neighbors with genuine empathy and action.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2016/04/refuge-from-the-storm?lang=eng"
      }
    ]
  },
  {
    id: "causse",
    initials: "GC",
    name: "Gérald Caussé",
    role: "Member of the Quorum of the Twelve Apostles",
    quorum: "Quorum of the Twelve Apostles",
    called: "Sustained as an Apostle November 6, 2025",
    background: "Born in Bordeaux, France; former food-distribution executive and Presiding Bishop of the Church (2015–2025).",
    shortSummary: "Teaches clearly about Christ’s grace perfecting our weaknesses, harmony of body and spirit, and wise stewardship.",
    bio: "Elder Gérald Caussé was born in Bordeaux, France, and earned a master’s degree in business from ESSEC Business School in Paris. He worked as an executive in the European food distribution industry before serving in the Seventy, as Presiding Bishop of the Church for ten years, and as a member of the Quorum of the Twelve Apostles.",
    timeline: [
      { label: "Born", detail: "May 20, 1963, in Bordeaux, France" },
      { label: "Married", detail: "Valérie Babin in the Bern Switzerland Temple on August 5, 1986" },
      { label: "Where They Studied", detail: "ESSEC Business School in France (master’s degree in business, 1987)" },
      { label: "Mission", detail: "Served one year in the French Air Force (NATO assignment) rather than a proselyting mission" },
      { label: "Called as an Apostle", detail: "Called and ordained November 6, 2025" },
      { label: "Called as Prophet", detail: "Not applicable (serves in the Quorum of the Twelve Apostles)" }
    ],
    officialBioUrl: "https://www.churchofjesuschrist.org/learn/gerald-j-causse?lang=eng",
    officialTalksUrl: "https://www.churchofjesuschrist.org/study/general-conference/speakers/gerald-causse?lang=eng",
    quote: "When we humbly recognize our limitations and rely on the Lord, His grace transforms our weaknesses into strengths.",
    talks: [
      {
        title: "A Living Witness of the Living Christ",
        occasion: "April 2020 General Conference",
        summary: "Testifies of how the Book of Mormon restores a clear, personal witness of the living, resurrected Savior.",
        url: "https://www.churchofjesuschrist.org/study/general-conference/2020/04/25causse?lang=eng"
      },
      {
        title: "For When I Am Weak, Then Am I Strong",
        occasion: "BYU Devotional (Dec 3, 2013)",
        summary: "Outlines four practical principles for building on spiritual gifts while letting Christ’s grace magnify our limitations.",
        url: "https://speeches.byu.edu/talks/gerald-causse/weak-strong/"
      },
      {
        title: "Harmony of Body and Spirit: A Key to Happiness",
        occasion: "BYU Devotional (Oct 13, 2020)",
        summary: "Explores how caring for both our physical health and inner spiritual light leads to lasting joy.",
        url: "https://speeches.byu.edu/talks/gerald-causse/harmony-body-spirit-key-happiness/"
      }
    ]
  }
];

// ===========================================================================
// DOM References & State
// ===========================================================================
const mainEl = document.getElementById("main-content");
const navToggle = document.getElementById("navToggle");
const primaryNav = document.getElementById("primaryNav");
const footerYear = document.getElementById("footerYear");

if (footerYear) {
  footerYear.textContent = `© ${new Date().getFullYear()} Independent Student Study Project`;
}

if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function closeMobileNav() {
  if (primaryNav && navToggle) {
    primaryNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
}

// ===========================================================================
// Render: Homepage
// ===========================================================================
function renderHome(filterQuorum = "all", searchQuery = "") {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredLeaders = LEADERS.filter((leader) => {
    const matchesQuorum =
      filterQuorum === "all" ||
      (filterQuorum === "fp" && leader.quorum === "First Presidency") ||
      (filterQuorum === "twelve" && leader.quorum === "Quorum of the Twelve Apostles");

    const matchesSearch =
      !normalizedQuery ||
      leader.name.toLowerCase().includes(normalizedQuery) ||
      leader.role.toLowerCase().includes(normalizedQuery) ||
      leader.shortSummary.toLowerCase().includes(normalizedQuery);

    return matchesQuorum && matchesSearch;
  });

  const fpLeaders = filteredLeaders.filter((l) => l.quorum === "First Presidency");
  const twelveLeaders = filteredLeaders.filter((l) => l.quorum === "Quorum of the Twelve Apostles");

  mainEl.innerHTML = `
    <section class="hero">
      <div class="container">
        <span class="hero-badge">REL 333 &bull; Independent Student Study Resource</span>
        <h1>Prophets &amp; Apostles of Jesus Christ</h1>
        <p>
          Explore concise biographies, life timelines, recommended General Conference and devotional talks, and direct links to official Church resources for all 15 members of the First Presidency and Quorum of the Twelve Apostles.
        </p>
        <div class="hero-actions">
          <a href="#leaders-directory" class="btn btn-primary">Explore All 15 Leaders</a>
          <a href="#about" class="btn btn-secondary">About This Project</a>
        </div>
      </div>
    </section>

    <div class="container" id="leaders-directory">
      <div class="filter-bar" role="region" aria-label="Filter leaders">
        <div class="filter-tabs" role="tablist" aria-label="Quorum filter">
          <button type="button" class="filter-tab ${filterQuorum === "all" ? "active" : ""}" data-filter="all">
            All Leaders (${LEADERS.length})
          </button>
          <button type="button" class="filter-tab ${filterQuorum === "fp" ? "active" : ""}" data-filter="fp">
            First Presidency (3)
          </button>
          <button type="button" class="filter-tab ${filterQuorum === "twelve" ? "active" : ""}" data-filter="twelve">
            Quorum of the Twelve (12)
          </button>
        </div>

        <div class="search-box">
          <label for="leaderSearch" class="sr-only">Search leaders by name or topic</label>
          <input
            type="search"
            id="leaderSearch"
            placeholder="Search by name or theme..."
            value="${escapeHtml(searchQuery)}"
          />
        </div>
      </div>

      ${
        filteredLeaders.length === 0
          ? `<div class="panel"><p>No leaders matched "<strong>${escapeHtml(searchQuery)}</strong>". Try clearing your search filter.</p></div>`
          : ""
      }

      ${
        fpLeaders.length > 0
          ? `
        <section class="quorum-section" aria-labelledby="fp-heading">
          <div class="section-header">
            <h2 id="fp-heading">The First Presidency</h2>
            <span class="section-count">${fpLeaders.length} ${fpLeaders.length === 1 ? "Leader" : "Leaders"}</span>
          </div>
          <div class="leaders-grid">
            ${fpLeaders.map(renderLeaderCard).join("")}
          </div>
        </section>
      `
          : ""
      }

      ${
        twelveLeaders.length > 0
          ? `
        <section class="quorum-section" aria-labelledby="twelve-heading">
          <div class="section-header">
            <h2 id="twelve-heading">Quorum of the Twelve Apostles</h2>
            <span class="section-count">${twelveLeaders.length} ${twelveLeaders.length === 1 ? "Apostle" : "Apostles"}</span>
          </div>
          <div class="leaders-grid">
            ${twelveLeaders.map(renderLeaderCard).join("")}
          </div>
        </section>
      `
          : ""
      }
    </div>
  `;

  document.querySelectorAll(".filter-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextFilter = btn.getAttribute("data-filter");
      const currentInput = document.getElementById("leaderSearch")?.value || "";
      renderHome(nextFilter, currentInput);
    });
  });

  const searchInput = document.getElementById("leaderSearch");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const val = e.target.value;
      renderHome(filterQuorum, val);
      const restoredInput = document.getElementById("leaderSearch");
      if (restoredInput) {
        restoredInput.focus();
        restoredInput.setSelectionRange(val.length, val.length);
      }
    });
  }
}

function renderLeaderCard(leader) {
  return `
    <article class="leader-card">
      <div>
        <div class="card-top">
          <div class="avatar-monogram" aria-hidden="true">${leader.initials}</div>
          <div>
            <span class="leader-role-badge">${leader.role}</span>
            <h3>${leader.name}</h3>
          </div>
        </div>
        <p>${leader.shortSummary}</p>
      </div>
      <div class="card-actions">
        <a href="#leader/${leader.id}" class="btn btn-navy">View Profile &amp; Talks</a>
        <a href="${leader.officialBioUrl}" target="_blank" rel="noopener noreferrer" aria-label="Official biography of ${leader.name}">
          Official Bio ↗
        </a>
      </div>
    </article>
  `;
}

// ===========================================================================
// Render: Full-Width Individual Leader Profile Page (1 of 15)
// ===========================================================================
function renderLeaderProfile(leaderId) {
  const index = LEADERS.findIndex((l) => l.id === leaderId);
  if (index === -1) {
    renderHome();
    return;
  }

  const leader = LEADERS[index];
  const prevLeader = LEADERS[(index - 1 + LEADERS.length) % LEADERS.length];
  const nextLeader = LEADERS[(index + 1) % LEADERS.length];

  mainEl.innerHTML = `
    <div class="container profile-wrapper">
      <nav class="breadcrumb" aria-label="Breadcrumb">
        <a href="#home">Home</a>
        <span aria-hidden="true">/</span>
        <span>${leader.quorum}</span>
        <span aria-hidden="true">/</span>
        <strong>${leader.name}</strong>
      </nav>

      <section class="profile-hero">
        <div class="profile-header-flex">
          <div class="profile-avatar-lg" aria-hidden="true">${leader.initials}</div>
          <div class="profile-meta">
            <span class="leader-role-badge">${leader.quorum} &bull; ${leader.role}</span>
            <h1>${leader.name}</h1>
            <div class="profile-facts">
              <span><strong>Apostolic Call:</strong> ${leader.called}</span>
              <span><strong>Background:</strong> ${leader.background}</span>
            </div>
            <div class="hero-actions">
              <a href="${leader.officialBioUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-navy">
                Read Official Biography on ChurchofJesusChrist.org ↗
              </a>
              <a href="${leader.officialTalksUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
                Browse All Conference Talks ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      <div class="profile-stack">
        <!-- Full-Width Biography Summary -->
        <section class="panel" aria-labelledby="bio-heading">
          <h2 id="bio-heading">Biography Summary</h2>
          <p>${leader.bio}</p>
          <blockquote class="quote-box">
            “${leader.quote}”
          </blockquote>
        </section>

        <!-- Full-Width Life & Ministry Timeline -->
        <section class="panel" aria-labelledby="timeline-heading">
          <h2 id="timeline-heading">Life &amp; Ministry Timeline</h2>
          <ul class="timeline-list">
            ${leader.timeline
              .map(
                (item) => `
              <li class="timeline-item">
                <span class="timeline-milestone">
                  <span class="timeline-dot" aria-hidden="true"></span>
                  ${escapeHtml(item.label)}
                </span>
                <span class="timeline-detail">${escapeHtml(item.detail)}</span>
              </li>
            `
              )
              .join("")}
          </ul>
        </section>

        <!-- Full-Width Recommended Talks -->
        <section class="panel" aria-labelledby="talks-heading">
          <h2 id="talks-heading">Recommended Talks &amp; Study Highlights</h2>
          ${leader.talks
            .map(
              (talk) => `
            <article class="talk-item">
              <div class="talk-meta">${talk.occasion}</div>
              <h3>${talk.title}</h3>
              <p>${talk.summary}</p>
              <a href="${talk.url}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
                Read or Watch Official Talk ↗
              </a>
            </article>
          `
            )
            .join("")}
        </section>
      </div>

      <nav class="profile-pager" aria-label="Leader profile pagination">
        <a href="#leader/${prevLeader.id}" class="btn btn-outline">← Previous: ${prevLeader.name}</a>
        <a href="#home" class="btn btn-outline">Back to All 15 Leaders</a>
        <a href="#leader/${nextLeader.id}" class="btn btn-outline">Next: ${nextLeader.name} →</a>
      </nav>
    </div>
  `;
}

// ===========================================================================
// Render: About & Study Reflection Page
// ===========================================================================
function renderAbout() {
  mainEl.innerHTML = `
    <div class="container about-section">
      <div class="panel">
        <span class="leader-role-badge">Project Overview</span>
        <h1 style="font-family:var(--font-serif); color:var(--color-navy-dark); margin-top:0.4rem;">
          About This Student Study Website
        </h1>
        <p>
          <strong>Witnesses of Christ</strong> is an independent student project built to make it simpler for students and interested learners to explore the lives, apostolic callings, and teachings of the 15 members of the First Presidency and Quorum of the Twelve Apostles of The Church of Jesus Christ of Latter-day Saints.
        </p>
        <p>
          Rather than reproducing full copyrighted speeches, every profile summarizes key biographical milestones, presents a life and ministry timeline, highlights selected General Conference and devotional addresses, and links directly to official sources on <strong>ChurchofJesusChrist.org</strong> and <strong>BYU Speeches</strong>.
        </p>

        <h2 style="margin-top:1.75rem;">What I Gained Through Building This Project</h2>
        <ul>
          <li>
            <strong>Deeper Faith in Jesus Christ:</strong> Studying messages across all 15 leaders reinforced that their primary calling as special witnesses is to point us to the Savior’s grace, covenants, and redeeming love.
          </li>
          <li>
            <strong>Familiarity with Living Prophets &amp; Apostles:</strong> Researching each leader’s background showed how diverse life experiences—from medicine, law, and aviation to education and international business—are consecrated in the Lord’s service.
          </li>
          <li>
            <strong>Front-End Web Development Practice:</strong> Designing a cohesive 16-view experience (1 homepage + 15 leader profiles) strengthened my skills in responsive CSS grid layouts, accessible navigation, semantic HTML, and client-side JavaScript rendering.
          </li>
        </ul>

        <div style="margin-top:1.5rem;">
          <a href="#home" class="btn btn-navy">Return to All 15 Leaders</a>
        </div>
      </div>
    </div>
  `;
}

// ===========================================================================
// Client-Side Hash Router & Helpers
// ===========================================================================
function updateActiveNav(route) {
  document.querySelectorAll(".nav-link").forEach((link) => {
    const target = link.getAttribute("data-nav");
    link.classList.toggle("active", target === route);
  });
}

function handleRoute() {
  closeMobileNav();
  const hash = window.location.hash || "#home";

  if (hash.startsWith("#leader/")) {
    const leaderId = hash.replace("#leader/", "").trim();
    updateActiveNav("");
    renderLeaderProfile(leaderId);
  } else if (hash === "#about") {
    updateActiveNav("about");
    renderAbout();
  } else {
    updateActiveNav("home");
    renderHome();
  }

  window.scrollTo({ top: 0, behavior: "instant" });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

window.addEventListener("hashchange", handleRoute);
window.addEventListener("DOMContentLoaded", handleRoute);
window.addEventListener("hashchange", handleRoute);
window.addEventListener("DOMContentLoaded", handleRoute);