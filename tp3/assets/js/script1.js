
function Next(){
    let page=window.location.href;
    if (page.includes("index.html")) {
    window.location.href = "page1.html";
  } else if (page.includes("page1.html")) {
    window.location.href = "page2.html";
  } else if (page.includes("page2.html")) {
    window.location.href = "page3.html";
  }
}




function Previous(){
    let page=window.location.href;
    if (page.includes("page1.html")) {
    window.location.href = "index.html";
  } else if (page.includes("page2.html")) {
    window.location.href = "page1.html";
  } else if (page.includes("page3.html")) {
    window.location.href = "page2.html";
  }
}
