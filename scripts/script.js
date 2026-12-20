const mastertitle =document.getElementById('mastertitle');
const masterUrl = document.getElementById("masterUrl");
const alllinks = document.querySelectorAll("a");   
const container = document.getElementById("container");
const masterlink = document.createElement("a");
masterlink.href = "#";
masterlink.className = "iframe";

const allLinks = [];
   for (let index = 0; index < alllinks.length; index++) {
        allLinks.push(alllinks[index].innerText);
        const linktxt = allLinks[index];
        const btn = document.createElement("button");
        btn.id=`btn${index+1}`;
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
