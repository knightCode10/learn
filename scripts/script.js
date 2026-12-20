const masterUrl = document.getElementById("masterUrl");
      const alllinks = document.querySelectorAll("a");
      const mastertitle =document.getElementById('mastertitle');
      const btn1 = document.getElementById("btn1");
      const btn2 = document.getElementById("btn2");
      const btn3 = document.getElementById("btn3");
      const container = document.getElementById("container");
      const masterlink = document.createElement("a");

      masterlink.href = "#";
      masterlink.className = "iframe";

      const allLinkedBtns = [
      "btn1", "btn2", "btn3", "btn4", "btn5",
      "btn6","btn7","btn8","btn9","btn10",
      "btn11", "btn12", "btn13", "btn14", "btn15",
      "btn16","btn17","btn18","btn19","btn20",
      "btn21", "btn22", "btn23", "btn24", "btn25",
    ];
      const allLinks = [];

      for (let index = 0; index < alllinks.length; index++) {
        //const element = allLinkedBtns[index];
        allLinks.push(alllinks[index].innerText);
        const linktxt = allLinks[index];
        const btn = document.createElement("button");
        btn.id = allLinkedBtns[index];
        btn.innerText = linktxt;
        masterUrl.appendChild(btn);
        btn.onclick = () => {
          let close = document.createElement("button");
          close.className = "closer";
          close.innerText = "x";
	  masterUrl.style.maxHeight="11"+"rem";
	  mastertitle.style.visibility="hidden";
          container.appendChild(close);
          let txt = alllinks[index].href;
          container.appendChild(masterlink);
          masterlink.innerText = alllinks[index].innerText;
          masterlink.addEventListener("click", () => {
            window.open(
              txt,
              "newwindow",
              "width=800,height=600,left=400,top=100",
            );
            return false;
          });
          close.addEventListener("click", () => {
            container.removeChild(masterlink);
            container.removeChild(close);
            masterUrl.style.maxHeight="27"+"rem";
	    mastertitle.style.visibility="visible";
          });
        };
      }

      const closedbtn2 = document.getElementById("closedbtn");
      closedbtn2.onclick = () => {
        closedbtn2.parentNode.style.display = "none";
      };
