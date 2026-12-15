export type Player = { id:string; name:string; team:string; role:string; nationality:string; runs:number; wickets:number; average:number; strikeRate:number; matches:number; highest:string; fours:number; sixes:number; image:string; years:string; note:string };
export const players:Player[] = [
 {id:'kohli',name:'Virat Kohli',team:'RCB',role:'Top-order batter',nationality:'India',runs:8661,wickets:4,average:39.54,strikeRate:132.85,matches:267,highest:'113',fours:771,sixes:291,image:'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=480&q=85',years:'2008–2026',note:'A volume scorer whose 2016 season remains the single-season benchmark.'},
 {id:'dhoni',name:'MS Dhoni',team:'CSK',role:'Wicketkeeper batter',nationality:'India',runs:5439,wickets:0,average:38.30,strikeRate:137.45,matches:278,highest:'84*',fours:375,sixes:252,image:'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=480&q=85',years:'2008–2025',note:'Finisher and long-time CSK captain; one of the league’s defining leaders.'},
 {id:'rohit',name:'Rohit Sharma',team:'MI',role:'Opening batter',nationality:'India',runs:7046,wickets:15,average:29.73,strikeRate:132.80, matches:272,highest:'109*',fours:620,sixes:302,image:'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=480&q=85',years:'2008–2026',note:'A multi-title captain and one of the league’s most prolific run-makers.'},
 {id:'gayle',name:'Chris Gayle',team:'RCB',role:'Opening batter',nationality:'West Indies',runs:4965,wickets:18,average:39.72,strikeRate:148.96,matches:142,highest:'175*',fours:404,sixes:357,image:'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?w=480&q=85',years:'2009–2021',note:'Owns the highest individual IPL score: 175 not out.'},
 {id:'abd',name:'AB de Villiers',team:'RCB',role:'Middle-order batter',nationality:'South Africa',runs:5162,wickets:0,average:39.70,strikeRate:151.68,matches:184,highest:'133*',fours:413,sixes:251,image:'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=480&q=85',years:'2008–2021',note:'Renowned for range, improvisation and high-impact middle-order batting.'},
 {id:'warner',name:'David Warner',team:'SRH',role:'Opening batter',nationality:'Australia',runs:6565,wickets:0,average:40.52,strikeRate:139.77,matches:184,highest:'126',fours:663,sixes:236,image:'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=480&q=85',years:'2009–2024',note:'Three-time Orange Cap winner and a consistent powerplay threat.'},
 {id:'bumrah',name:'Jasprit Bumrah',team:'MI',role:'Fast bowler',nationality:'India',runs:69,wickets:183,average:22.17,strikeRate:18.9,matches:145,highest:'16*',fours:4,sixes:1,image:'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?w=480&q=85',years:'2013–2026',note:'Elite control across phases, especially at the end of an innings.'},
 {id:'malinga',name:'Lasith Malinga',team:'MI',role:'Fast bowler',nationality:'Sri Lanka',runs:88,wickets:170,average:19.79,strikeRate:16.6,matches:122,highest:'17',fours:5,sixes:3,image:'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=480&q=85',years:'2009–2019',note:'A defining death-overs specialist and four-time champion with Mumbai.'},
 {id:'raina',name:'Suresh Raina',team:'CSK',role:'Middle-order batter',nationality:'India',runs:5528,wickets:25,average:32.51,strikeRate:136.76,matches:205,highest:'100',fours:506,sixes:203,image:'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=480&q=85',years:'2008–2021',note:'A central figure in CSK’s early success and a prolific No. 3.'},
 {id:'rashid',name:'Rashid Khan',team:'GT',role:'Leg-spin bowler',nationality:'Afghanistan',runs:585,wickets:158,average:20.66,strikeRate:141.2,matches:121,highest:'79*',fours:42,sixes:36,image:'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=480&q=85',years:'2017–2026',note:'A high-control leg-spinner who also contributes late-order power.'},
 {id:'andre',name:'Andre Russell',team:'KKR',role:'All-rounder',nationality:'West Indies',runs:2651,wickets:123,average:28.81,strikeRate:174.18,matches:140,highest:'88*',fours:175,sixes:223,image:'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?w=480&q=85',years:'2012–2026',note:'A high-impact all-rounder with exceptional boundary-hitting rates.'},
 {id:'gayle2',name:'Shikhar Dhawan',team:'PBKS',role:'Opening batter',nationality:'India',runs:6769,wickets:4,average:35.25,strikeRate:127.14,matches:222,highest:'106*',fours:768,sixes:152,image:'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=480&q=85',years:'2008–2024',note:'Among the league’s leading run-scorers and a reliable top-order presence.'}
];
export const teams = [
 {id:'CSK',name:'Chennai Super Kings',short:'CSK',color:'#e8bd42',titles:5,home:'Chennai',about:'A franchise built around continuity, calm decision-making and a formidable home identity.'},
 {id:'MI',name:'Mumbai Indians',short:'MI',color:'#6aa8e8',titles:5,home:'Mumbai',about:'Five-time champions with a record of developing match-winning pace and batting talent.'},
 {id:'KKR',name:'Kolkata Knight Riders',short:'KKR',color:'#a995d5',titles:3,home:'Kolkata',about:'A tactically flexible side with three titles and a strong spin-bowling tradition.'},
 {id:'RCB',name:'Royal Challengers Bengaluru',short:'RCB',color:'#c96e67',titles:2,home:'Bengaluru',about:'A high-profile batting franchise that claimed its first title in 2025 and repeated in 2026.'},
 {id:'SRH',name:'Sunrisers Hyderabad',short:'SRH',color:'#e58c42',titles:1,home:'Hyderabad',about:'A side associated with aggressive top-order intent and fast-bowling depth.'},
 {id:'RR',name:'Rajasthan Royals',short:'RR',color:'#d28cae',titles:1,home:'Jaipur',about:'The inaugural champions, known for scouting and backing emerging talent.'},
 {id:'GT',name:'Gujarat Titans',short:'GT',color:'#8ba9c7',titles:1,home:'Ahmedabad',about:'A new-era franchise that won the title in its debut season.'},
 {id:'DC',name:'Delhi Capitals',short:'DC',color:'#6b8fca',titles:0,home:'Delhi',about:'A franchise with a long history under changing names and identities.'},
 {id:'PBKS',name:'Punjab Kings',short:'PBKS',color:'#cf7775',titles:0,home:'Mullanpur',about:'An original IPL franchise with a rich history of explosive individual seasons.'},
 {id:'LSG',name:'Lucknow Super Giants',short:'LSG',color:'#7bb7ae',titles:0,home:'Lucknow',about:'One of the league’s newer teams, joining in 2022.'}
];
export const seasons = [
 {year:2026,champion:'Royal Challengers Bengaluru',runner:'Gujarat Titans',orange:'Vaibhav Sooryavanshi',runs:776,purple:'Kagiso Rabada',wickets:29,teams:10},
 {year:2025,champion:'Royal Challengers Bengaluru',runner:'Punjab Kings',orange:'Sai Sudharsan',runs:759,purple:'Prasidh Krishna',wickets:25,teams:10},
 {year:2024,champion:'Kolkata Knight Riders',runner:'Sunrisers Hyderabad',orange:'Virat Kohli',runs:741,purple:'Harshal Patel',wickets:24,teams:10},
 {year:2023,champion:'Chennai Super Kings',runner:'Gujarat Titans',orange:'Shubman Gill',runs:890,purple:'Mohammed Shami',wickets:28,teams:10},
 {year:2022,champion:'Gujarat Titans',runner:'Rajasthan Royals',orange:'Jos Buttler',runs:863,purple:'Yuzvendra Chahal',wickets:27,teams:10},
 {year:2021,champion:'Chennai Super Kings',runner:'Kolkata Knight Riders',orange:'Ruturaj Gaikwad',runs:635,purple:'Harshal Patel',wickets:32,teams:8},
 {year:2020,champion:'Mumbai Indians',runner:'Delhi Capitals',orange:'KL Rahul',runs:670,purple:'Kagiso Rabada',wickets:30,teams:8},
 {year:2019,champion:'Mumbai Indians',runner:'Chennai Super Kings',orange:'David Warner',runs:692,purple:'Imran Tahir',wickets:26,teams:8},
 {year:2018,champion:'Chennai Super Kings',runner:'Sunrisers Hyderabad',orange:'Kane Williamson',runs:735,purple:'Andrew Tye',wickets:24,teams:8},
 {year:2017,champion:'Mumbai Indians',runner:'Rising Pune Supergiant',orange:'David Warner',runs:641,purple:'Bhuvneshwar Kumar',wickets:26,teams:8},
 {year:2016,champion:'Sunrisers Hyderabad',runner:'Royal Challengers Bengaluru',orange:'Virat Kohli',runs:973,purple:'Bhuvneshwar Kumar',wickets:23,teams:8},
 {year:2015,champion:'Mumbai Indians',runner:'Chennai Super Kings',orange:'David Warner',runs:562,purple:'Dwayne Bravo',wickets:26,teams:8},
 {year:2014,champion:'Kolkata Knight Riders',runner:'Kings XI Punjab',orange:'Robin Uthappa',runs:660,purple:'Mohit Sharma',wickets:23,teams:8},
 {year:2013,champion:'Mumbai Indians',runner:'Chennai Super Kings',orange:'Michael Hussey',runs:733,purple:'Dwayne Bravo',wickets:32,teams:9},
 {year:2012,champion:'Kolkata Knight Riders',runner:'Chennai Super Kings',orange:'Chris Gayle',runs:733,purple:'Morne Morkel',wickets:25,teams:9},
 {year:2011,champion:'Chennai Super Kings',runner:'Royal Challengers Bengaluru',orange:'Chris Gayle',runs:608,purple:'Lasith Malinga',wickets:28,teams:10},
 {year:2010,champion:'Chennai Super Kings',runner:'Mumbai Indians',orange:'Sachin Tendulkar',runs:618,purple:'Pragyan Ojha',wickets:21,teams:8},
 {year:2009,champion:'Deccan Chargers',runner:'Royal Challengers Bengaluru',orange:'Matthew Hayden',runs:572,purple:'RP Singh',wickets:23,teams:8},
 {year:2008,champion:'Rajasthan Royals',runner:'Chennai Super Kings',orange:'Shaun Marsh',runs:616,purple:'Sohail Tanvir',wickets:22,teams:8}
];
export const matches = [
 {id:'2026-final',season:2026,date:'31 MAY 2026',venue:'Narendra Modi Stadium, Ahmedabad',stage:'Final',home:'RCB',away:'GT',scoreHome:'161/5',oversHome:'18.0',scoreAway:'155/8',oversAway:'20.0',result:'Royal Challengers Bengaluru won by 5 wickets',status:'RESULT'},
 {id:'2025-final',season:2025,date:'03 JUN 2025',venue:'Narendra Modi Stadium, Ahmedabad',stage:'Final',home:'RCB',away:'PBKS',scoreHome:'190/9',oversHome:'20.0',scoreAway:'184/7',oversAway:'20.0',result:'Royal Challengers Bengaluru won by 6 runs',status:'RESULT'},
 {id:'2024-final',season:2024,date:'26 MAY 2024',venue:'M. A. Chidambaram Stadium, Chennai',stage:'Final',home:'SRH',away:'KKR',scoreHome:'113/10',oversHome:'18.3',scoreAway:'114/2',oversAway:'10.3',result:'Kolkata Knight Riders won by 8 wickets',status:'RESULT'},
 {id:'2023-final',season:2023,date:'29 MAY 2023',venue:'Narendra Modi Stadium, Ahmedabad',stage:'Final',home:'GT',away:'CSK',scoreHome:'214/4',oversHome:'20.0',scoreAway:'171/5',oversAway:'15.0',result:'Chennai Super Kings won by 5 wickets (DLS)',status:'RESULT'}
];
export const sources = [
 {name:'Indian Express',detail:'IPL champions and finals archive, 2008–2025',url:'https://indianexpress.com/article/sports/ipl/ipl-full-list-winners-rcb-vs-pbks-final-indian-premier-league-10045237/lite/'},
 {name:'IPL.com',detail:'Season-wise Orange Cap and Purple Cap winners, 2008–2025',url:'https://www.ipl.com/cricket/news/ipl-orange-and-purple-cap-winners-complete-season-wise-list-from-2008-to-2025/'},
 {name:'Business Standard',detail:'2026 Orange Cap season record',url:'https://www.business-standard.com/cricket/ipl/2008-to-2026-full-list-of-orange-cap-winners-in-indian-premier-league-126053100693_1.html'},
 {name:'Game on Field',detail:'IPL champions and final records through 2026',url:'https://www.gameonfield.in/cricket/champions/indian-premier-league'}
];
