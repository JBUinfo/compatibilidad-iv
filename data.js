// Generated from the photo IMG_0085.jpg (Tabla de compatibilidad en Y). Row i / column i = DRUGS[i].
// C = compatible, I = incompatible, . = sin datos, X = diagonal.
const DRUGS=[{"name":"Aciclovir","alias":""},{"name":"Amikacina","alias":""},{"name":"Amiodarona","alias":""},{"name":"Amoxi/Clav","alias":"amoxicilina clavulanico"},{"name":"Ampicilina","alias":""},{"name":"Bicarbonato Na","alias":"bicarbonato sodico"},{"name":"Cloruro Ca","alias":"cloruro calcico calcio"},{"name":"Caspofungina","alias":""},{"name":"Cefazolina","alias":""},{"name":"Cefepime","alias":""},{"name":"Ceftazidima","alias":""},{"name":"Ceftriaxona","alias":""},{"name":"Cefuroxima","alias":""},{"name":"Ciprofloxacino","alias":"ciprofloxacina"},{"name":"Cisatracurio","alias":""},{"name":"Clindamicina","alias":""},{"name":"Cloxacilina","alias":""},{"name":"Cotrimoxazol","alias":"trimetoprim sulfametoxazol"},{"name":"Daptomicina","alias":""},{"name":"Dexmedetomidina","alias":""},{"name":"Dobutamina","alias":""},{"name":"Dopamina","alias":""},{"name":"Eritromicina","alias":""},{"name":"Fentanilo","alias":""},{"name":"Fenilefrina","alias":""},{"name":"Fluconazol","alias":""},{"name":"Fosfomicina","alias":""},{"name":"Furosemida","alias":""},{"name":"Ganciclovir","alias":""},{"name":"Gentamicina","alias":""},{"name":"Heparina","alias":""},{"name":"Imipenem","alias":""},{"name":"Insulina","alias":""},{"name":"Ketamina","alias":""},{"name":"Labetalol","alias":""},{"name":"Levetiracetam","alias":""},{"name":"Levofloxacino","alias":"levofloxacina"},{"name":"Linezolid","alias":""},{"name":"Magnesio sulfato","alias":"sulfato de magnesio"},{"name":"Meropenem","alias":""},{"name":"Metoclopramida","alias":""},{"name":"Metronidazol","alias":""},{"name":"Midazolam","alias":""},{"name":"Morfina HCl","alias":"morfina cloruro"},{"name":"N-Acetilcisteína","alias":"acetilcisteina nac"},{"name":"Nitroglicerina","alias":"ntg"},{"name":"Nitroprusiato","alias":""},{"name":"Noradrenalina","alias":"norepinefrina"},{"name":"Omeprazol","alias":""},{"name":"Penicilina G","alias":""},{"name":"Pipe/Tazo","alias":"piperacilina tazobactam"},{"name":"Potasio Cl","alias":"cloruro potasico kcl"},{"name":"Propofol","alias":""},{"name":"Rifampicina","alias":""},{"name":"Tigeciclina","alias":""},{"name":"Tobramicina","alias":""},{"name":"Urapidilo","alias":"uraipidilo"},{"name":"Valproico","alias":"acido valproico valproato"},{"name":"Vancomicina","alias":""},{"name":"Vasopresina","alias":""},{"name":"Nutrición parenteral","alias":"nutricion parenteral npt"}];
const MATRIX=[
 "XC..CCCICCCCC.IC....IIC..C...CCC.I..ICCICC.CI....CICC..C..C..",
 "CXCII.C.IIIII.C.I..C..I..C.C..I...C.CCC...CC.....IICI.......C",
 ".CXIIIC.I.ICCC.C...CCCCCCC.I.CIIC.C...I..CCC.CIC.CIC...C..CC.",
 ".IIX.I.......I........I.I.................I............I.....",
 "CII.X..I.I...III...C.II..I....I.CIC.CCC...IC.......CI.....I.C",
 "C.II.XI..CIC.II..I.CII........CICII.CCI...I....I..ICI.....C..",
 "CCC..IX....I........IC........I.......I....C..IC.C..I.....I..",
 "I...I..XII.I...I.I.........I..I...................I..........",
 "CII....IX.....I....C..I..C....C.C.C..CC...CCI.......C.....I.C",
 "CI..IC.I.X...I...C.CIII..C.CI..C..I...I.ICI.I.....C.C..I..I..",
 "CII..I....X..CI....CI.I..I.C.CC..CC..C....ICI.......C..ICCI.C",
 "CIC..CII...X..CI...C..I..I....C...I..C...I.C........C..I..I.C",
 "CIC.........XII....C..I..I...........C....ICI.......C..I..I.C",
 "..CIII...IC.IXCII..CCC.....I.I.......CIICIC......IICI..C....C",
 "IC..II..I.ICICXC.I.CCC.CCC.IICIC.....CC.CCCC.CIC..ICI..C..C..",
 "C.C.I..I...I.ICX...C.....I....C...C.CCC...CC......C.C..I....C",
 ".I...........I..XI..I.I...........I.......I.II.........I..I..",
 ".....I.I.C....I.IX.C.....I........C..IC...IC......C.........C",
 "..................X..........................................",
 ".CC.CC..CCCCCCCC.C.XCCC..C.C.CC...C.CCC.CC.C.C.C..CCC..C..C..",
 "I.C..II..II..CC.I..CXC.C.C.I..I.C.C.CCC...ICICIC..ICC......CC",
 "I.C.IIC..I...CC....CCX.C.C.I..C.I.C.CC...CCC.CCC..CCC......C.",
 "CICII...IIIII...I..C..X..I.I..C...C..IC...CCI....I....II....C",
 "..C...........C.....CC.X...C..C...C.CC..C.CCIC.C...CC.......C",
 "..CI..........C.........X..I........C...............I......C.",
 "CCC.I...CCIII.CI.I.CCCI..X.ICCCI.....C.CCCCC.C...CC.C..C..C.C",
 "..........................X..................................",
 ".CI....I.CC..II....CIIICII.X.IC..II.ICICI.IC.CCC.ICCC..CI...C",
 ".........I....I..........C..X........C............I.C........",
 "C.C.......C..IC....C.....C.I.XI.C.C.CCCC..CC........I.......C",
 "CII.ICIIC.CC..IC...CICCC.C.C.IX.CII.ICCCCCCC.CCC.CCCC..I..IC.",
 "C.I..I...C....C..........I.....XC....C....I.........C.......C",
 "..C.CC..C...........CI.......CCCXII.C.CC..CCICCI...CC..C..C.C",
 "I...II....C................I..I.IX.....I...C.I......I........",
 ".CC.CI..CICI...CIC.CCCCC...I.CI.I.X..CC..CCC.CCC.C.CC..C..C..",
 "...................................X.........................",
 "IC..CC.........C...CCC.CC..I.CI.C...XC..C..C.II..C..I.....C..",
 "CC..CC..C.CCCCCC.I.CCCIC.C.CCCCC..C.CXCCCCCC.C....CC...C..C..",
 "CCI.CII.CI...ICC.C.CC.C....I.CC.C.C..CX..C.C..CI.CCCC..C..C..",
 "I............I...........C.C.CC.CI...C.XCI.C...C..........C.C",
 "C........I...CC....C...C.C.I..C.....CC.CX..C......C.I.......C",
 "C.C......C.I.IC....C.C...C....C...C..CCI.XCCI.....C.........C",
 ".CCIII..CII.ICCCII..ICCC.C.I.CCIC.C..C...CXC.CCCI..CC..C.IC.C",
 "CCC.C.C.C.CCC.CC.C.CCCCC.C.C.CC.CCC.CCCCCCCX.CCC..CCC..C..C.C",
 "I.......III.I...I...I.II........I........I..X................",
 "..C...........C.I..CCC.C.C.C..C.CIC.IC....C..XCC....C......CC",
 "..I...I.......I.....IC.....C..C.C.C.I.C...C..CXC...CC.......C",
 "..C..IC.......C....CCC.C...C..C.I.C...IC..C..CCX...CC......CC",
 "..........................................I.....X.....I...I..",
 "CIC...C......I........I..C.I..C...C.C.C..........X..........C",
 "III..I.I.C...IIC.C.CIC...C.CI.C......CC.CC........XC...I..I.C",
 "CCC.CC.......CC....CCC.C...C..C.C.C..CC...C...CC..CXI.....C.C",
 "CI..III.CCCCCIIC...CCC.CIC.CCICCCIC.I.C.I.C..CCC...IX..I..C..",
 ".....................................................X.......",
 "......................I.........................I.....X......",
 "C.CI.....IIIICCII..C..I..C.C..I.C.C..CC...C.......I.I..X....C",
 "..........C................I............................X....",
 "..........C...............................I..............X...",
 "C.C.ICI.IIIII.C.I..C.....C....I.C.C.CCCC..C.....I.ICC.....X.C",
 "..C.................CC..C.....C..............C.C...........X.",
 ".C..C...C.CCCC.C.C..C.CC.C.C.C.CC......CCCCC.CCC.CCC...C..C.X"
];
function lookup(a,b){
  if(a===b)return{result:'same',oneSided:false};
  const x=MATRIX[a][b],y=MATRIX[b][a];
  if(x==='I'||y==='I')return{result:(x==='C'||y==='C')?'conflict':'I',oneSided:x!==y};
  if(x==='C'||y==='C')return{result:'C',oneSided:x!==y};
  return{result:'none',oneSided:false};
}
if(typeof module!=='undefined')module.exports={DRUGS,MATRIX,lookup};
