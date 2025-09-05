document.addEventListener("DOMContentLoaded", function () {
  runProgram();
});

async function runProgram() {
  let selected;
  let selectedID;
  let color;
  let active;
  let steder;

  // 0. hent json data
  //------------------------------------------------------------------------------------

  let myJson = await fetch("map.json");
  steder = await myJson.json();
  console.log(steder);

  // 1. Load svg map
  //------------------------------------------------------------------------------------

  let mySvg = await fetch("europe_map.svg");
  let svg = await mySvg.text();

  document.querySelector("#kort").innerHTML = svg;

  // 2. find infoboksee og skjul dem
  //------------------------------------------------------------------------------

  // 3. Skift farve ved klik, og vis tekst
  //-----------------------------------------------------------------------

  document.querySelector("#kort #poi").addEventListener("click", function (evt) {
    clicked(evt);
  });

  //function clicked
  //--------------------------------------------------------------------

  function clicked(obj) {
    // a. find det klikkede element
    //----------------------------------------------
    console.log(obj.target);
    selected = obj.target;

    // b. find det klikkede elementets ID
    //---------------------------------------------

    selectedID = selected.getAttribute("id");

    // c. find  det klikkede elements fillfarve
    //---------------------------------------------

    color = selected.getAttribute("fill");

    // d. vis infoboksee
    //--------------------------------------------

    // vis json

    steder.forEach((sted) => {
      if (sted.sted == selectedID) {
        document.querySelector("#tekst").textContent = sted.tekst;
      }
    });

    // 4. hvis der tidligere har været klikket skal det forige element skifte farve til original
    //------------------------------------------------------------------------------------

    if (active) {
      active.setAttribute("fill", color);
    }

    //gør det klikkede til det aktive
    //-------------------------------------------------------------------------

    active = selected;

    //skift farve på det valgte
    //-------------------------------------------------------------------------

    if (color === "#008eff") {
      document.querySelector("#" + selectedID).setAttribute("fill", "#DDFF00");
    }
    //reset farve og skjul tekst hvis valgt elementet allerede er aktivt
    //--------------------------------------------------------------------------
    else {
      document.querySelector("#" + selectedID).setAttribute("fill", "#008eff");
    }
  }
}
