// uppgift 2 variabler och scope


  console.log("var - före block -", namn);

// båda let och const kommer ger fel 
  //console.log("let - före block -", land); 
  //console.log("const - före block - ", ålder);


{
  // var syns utanför block, let/const gör det inte
  var namn = "karim";
  let land= "Från Syrien";
  const ålder = "är 22 år";

  console.log("var - i block -", namn);
  console.log("let - i block -", land);
  console.log("const - i block - ", ålder);
}


console.log("var - Efter block:", namn); // kommer fungerar 
//console.log("Efter block:", land); // kommer ge fel  
//console.log("Efter block:", ålder); // kommer ge fel 

/* …
Reflektion uppgift 2
1. Beskriver hur var, let och const skiljer sig gällande block.

"var" finns på det globala objektet, och existerar inom sin funktion.
Medan let och const existerar inom sitt block. Därför fungerar "var" efter blocket
medan "let" och "const" bara användas inne i blocket



2. Reflekterar över vad som händer vid olika placering av console.log() (före
blocket, i blocket, efter blocket).

Före: 
 När jag skriver console.log före blocket finns ingen av variabler som gör att 
"var" kommer ge Undefined och "let" och "const" ger Kompileringsfel.

Inne:
i blocket fungerar alla tre.

 Efter:
fungerar bara "var", eftersom let och const inte är tillgängliga, 
 För att "let" och "const" endast finns inne i blocket där de skapades.

*/





//"----- UPPGIFT 3 -----"

console.log("'3' == 3", '3' == 3);
console.log("'3' === 3", '3' === 3);

console.log("NaN === NaN", NaN === NaN);
console.log("null == undefined ", null == undefined);
console.log("null === undefined", null === undefined);


console.log ("Är undefined truthy eller fasly?", undefined ? "truthy" : "falsy");


/*
Reflektion UPPGIFT 3: 

1. Förklarar output för de olika värdena som du testade med == och === och på 
vilket sätt de skiljer sig åt. 

i "==" den gör implicit typkonvertering innan det jämför två värde. Därför blir "3" är lika med 3.
medan i "===" gör en strikt jämförese där det måste vara exakt samma,
i våra exempel med "3" så räknas det en string jämfört med en siffra därför bli det fel



2. Förklarar vad som händer när ett uttryck står för sig självt i exempelvis en 
tenerary operator eller inom parenteserna hos en if-sats. 

När den står för sig själv, så det jämförs inte med något annat värde, det leder antigen till "truthy" eller "falsy".
Det är inte samma som bool-värde "true" eller "false".
Hos en if-sats skulle har gått samma väg om ett värde har varit "truthy" som om det var "true"



3. Förklarar vad NaN, undefined och null representerar. 

NaN (Not a Number): representerar ett värde som inte är ett nummer
undefined : representerar en variabel som har deklarerats men inte tilldelats något värde
null: representerar att värdet saknas medvetet

*/





//"----- UPPGIFT 4 -----"

const greet = (name) => {
    return "Hej" + name ;
}

console.log (greet (" Karim"));



let name = "Ahmed"


console.log("Utanför funktionen: ", name);

console.log("Funktionens returvärde: ", greet(" Mohammed"));

console.log("Efter funktionsanrop: ", name);





/*
Reflektion uppgift 4

1. Beskriver skillnaden mellan de olika sätten att skapa en funktion
(funktionsdeklaration, funktionsuttryck och arrowfunktion), samt varför du valde
den varianten som du valde.

funktionsdeklaration: måste skriva ordet "function", och namn på funktionen, parentser det kan finnas patametrar inuti,
och slutligen följt av måsvingar med funktionens innehåll.  -- function x(y){}  --

funktionsuttryck: Att man lagarar en function i en variabel. -- const x = function() {} --

arrowfunktion: det liknar funktionsuttryck men skriv på lite annorlunda sätt, 
dvs istället att man skriver ordet "function" så skriver man bara () följt av en pil => innan månsvingar. 
-- const x = () => {} --

jag valde varianten arrowfunktion för det är enkare och mindre kod, dvs jag kan köra min variabel direkt.




2. Reflekterar över vad du behöver tänka på gällande varifrån du kan anropa dina
funktioner (innan/efter funktionerna har skapats).

Jag behöver tänka att funktionsdeklaration kan anropas innan det skappas.
Medan funktionsuttryck kan inte anropas innan det skappas.



3. Förklararar vad som händer om du ändrar variabeln/parametern name i de olika
situationerna och hur det påverkar utskrifterna på de olika ställena i koden.

Variabeln som ligger utanför funktionen är global. 
Parametern name inne i funktionen är lokal så ändringar påverkar bara funktionen.
De två krockar inte med varandra även om dem har samma namn eftersom de ligger i olika scope.


4. Förklarar skillnaden mellan parameter, variabel och argument. 

Parameter: är som ett namn i en funktionsdefinition som fungerar som en platshållare för dat,
med särskild roll att ta emot värden från argument vid funktionsanrop.

variabel: Ett namn som lagras ett värde – både i och utanför funktioner.

Argument: det är själva värde som skickas in när en funktion anropas. 



*/






