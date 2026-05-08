const body_js = document.getElementsByTagName("body")[0];
const text_js = document.getElementsByClassName("light");
const navy_js = document.getElementsByClassName("Navy");
const dotted_js = document.getElementsByClassName("dotted");
const ul_js = document.getElementsByTagName("ul")[0];
const p_js = document.getElementsByTagName("p");
const h2_js = document.getElementsByTagName("h2")[0];
const main_js = document.getElementsByTagName("main")[0];
const p_darktag = document.createElement("p");
const h2_darktag = document.createElement("h2");
const h2_light = document.createElement("h2");
const p_darktext = document.createTextNode("ダークモードって目に優しくて好きですみんなもダークモードにしよう（ダークモード限定テキスト）");
h2_darktag.append("も～く～じ～");
h2_light.append("目次");
h2_light.classList.add("light");
let j = 0;
function switch_theme(){
    body_js.classList.toggle("bodydark");
    ul_js.classList.toggle("uldark");
    h2_darktag.classList.toggle("dark");
    for(let i = 0; i < text_js.length; i++) {
        text_js[i].classList.toggle("dark");
    }
    for(let i = 0; i < navy_js.length; i++) {
        navy_js[i].classList.toggle("Navydark");
    }
    for(let i = 0; i < dotted_js.length; i++) {
        dotted_js[i].classList.toggle("dotteddark");
    }
    if (button_js.textContent == "ダークモードにしたいならクリック"){
        button_js.textContent = "ライトモードにしたいならクリック";
        p_js[0].appendChild(p_darktag);
        p_darktag.appendChild(p_darktext);
        window.alert("ダークモードにします");
        window.alert("それに伴いテキストを変更します");
        if (j == 0){
            main_js.replaceChild(h2_darktag, h2_js);
            j = j + 1
        }
    }
    else {
        button_js.textContent = "ダークモードにしたいならクリック";
        window.alert("ライトモードにします");
        window.alert("限定テキスト読んでくれた？実は目次も変わってるよ！永久に");
        p_js[1].remove();
    }
}
const button_js = document.getElementById("lightdark");
button_js.addEventListener("click", switch_theme);