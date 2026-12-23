export const initialTraffic = [
 {id:1, area:'Anna Salai', zone:'Central', vehicles:1240, congestion:'High', updated:'2 min ago', trend:'+12%'},
 {id:2, area:'OMR - Perungudi', zone:'South', vehicles:860, congestion:'Moderate', updated:'4 min ago', trend:'-4%'},
 {id:3, area:'Poonamallee High Road', zone:'West', vehicles:690, congestion:'Low', updated:'5 min ago', trend:'-8%'},
 {id:4, area:'T. Nagar Junction', zone:'Central', vehicles:1480, congestion:'High', updated:'1 min ago', trend:'+18%'},
 {id:5, area:'ECR - Thiruvanmiyur', zone:'East', vehicles:510, congestion:'Low', updated:'6 min ago', trend:'-2%'}
];
export const initialIssues = [
 {id:101,title:'Pothole reported near signal',location:'Adyar, LB Road',category:'Road damage',priority:'High',status:'In progress',reported:'Today, 09:42'},
 {id:102,title:'Streetlight not working',location:'Velachery Main Road',category:'Streetlight',priority:'Medium',status:'Open',reported:'Today, 08:15'},
 {id:103,title:'Overflowing public bin',location:'Mylapore, Mada Street',category:'Waste',priority:'Low',status:'Resolved',reported:'Yesterday, 18:30'},
 {id:104,title:'Water leak on footpath',location:'Guindy Industrial Estate',category:'Water',priority:'High',status:'Open',reported:'Yesterday, 16:05'}
];
export const transit = [
 {id:1,route:'MTC 21G',from:'Broadway',to:'Tambaram',occupancy:82,onTime:91,vehicles:18,status:'Busy'},
 {id:2,route:'MTC 5E',from:'Parrys',to:'Besant Nagar',occupancy:54,onTime:96,vehicles:12,status:'Normal'},
 {id:3,route:'Metro Blue Line',from:'Wimco Nagar',to:'Airport',occupancy:67,onTime:98,vehicles:24,status:'Normal'},
 {id:4,route:'MTC 570',from:'CMBT',to:'Kelambakkam',occupancy:93,onTime:84,vehicles:15,status:'Crowded'}
];
export const trafficTrend = [{time:'06:00',cars:320,buses:60},{time:'08:00',cars:980,buses:180},{time:'10:00',cars:720,buses:140},{time:'12:00',cars:650,buses:120},{time:'14:00',cars:790,buses:155},{time:'16:00',cars:1050,buses:210},{time:'18:00',cars:1380,buses:260},{time:'20:00',cars:860,buses:170}];
export const transitTrend = [{day:'Mon',ridership:42},{day:'Tue',ridership:48},{day:'Wed',ridership:45},{day:'Thu',ridership:55},{day:'Fri',ridership:68},{day:'Sat',ridership:61},{day:'Sun',ridership:39}];
