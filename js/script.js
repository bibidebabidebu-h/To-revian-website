const loadingAreaGreenGreen = document.querySelector('#loading');
const loadingAreaGreen = document.querySelector('#loading-screen');
const loadingText = document.querySelector('#loading p');

window.addEventListener('load', () => {
// ローディング中(濃い緑色)
loadingAreaGreenGreen.animate(
  {
    opacity: [1, 0],
    visibility: 'hidden',
  },
  {
    duration: 2000,
    delay:1200,
    easing: 'ease',
    fill:  'forwards',
  }
);
// ローディング中(緑スクリーン)
loadingAreaGreen.animate(
  {
    translate: ['0 100vh', '0 0', '0 -100vh']
  },
  {
    duration: 2000,
    delay: 800,
    easing: 'ease',
    fill: 'forwards',
  }
);
// ローディング中テキスト
loadingText.animate(
  [
    {
      opacity: 1,
      offset: .8 //80%
    },
    {
      opacity: 0,
      offset: 1 //100%
    },
  ],
  {
    duration: 1200,
    easing: 'ease',
    fill: 'forwards',
  }
);
});



//ダークモード
const themeButton = document.getElementById("dark");

// 保存されているテーマを読み込む
if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
    themeButton.textContent = "🌕";
}

themeButton.addEventListener("click", changeTheme);
//ダークモードの状態保存
function updateThemeIcon(){
    if(document.body.classList.contains("dark")){
        themeButton.textContent = "🌕";
    }else{
        themeButton.textContent = "⛅";
    }
}

function changeTheme(){
    document.body.classList.toggle("dark");
    updateThemeIcon();
}

const menu = [
    {
        name:"特製トマトパスタ",
        category:"food",
        price:"1200円"
    },

    {
        name:"気まぐれロマンピザ",
        category:"food",
        price:"1500円"
    },
    {
        name:"フルーツピザ",
        category:"food",
        price:"700円"
    },
    {
        name:"冷静パスタ(トマト)",
        category:"food",
        price:"1300円"
    },
    {
        name:"ボトルワイン(赤・白)",
        category:"drink",
        price:"4000円"
    },
    {
        name:"ワイン(1杯)(赤・白)",
        category:"drink",
        price:"700円"
    },
    {
        name:"季節のケーキ",
        category:"dessert",
        price:"600円"
    },

    {
        name:"店主の気まぐれドリンク",
        category:"drink",
        price:"500円"
    },
    {
        name:"ウーロン茶",
        category:"drink",
        price:"0円(セルフサービス)"
    }
];



//表示場所を探す→中身を消す→配列を1個ずつ取り出す→HTMLを追加する
function displayMenu(items) {
  const list = document.getElementById("menu-list");
  if(!list){
        return;
    }//listが無ければ無視
   list.innerHTML = "";
   items.forEach(function(item) {
       list.innerHTML += `
           <div class="menu-card">
             <h3>${item.name}</h3>
              <p>${item.price}</p>
           </div>
       `;
   });
}
displayMenu(menu);
// 全部表示
const allButton = document.getElementById("all");
if(allButton){
    allButton.addEventListener("click", function(){
        displayMenu(menu);
    });
}
// 料理だけ表示
const foodButton = document.getElementById("food");

if(foodButton){
    foodButton.addEventListener("click", function(){
        const foodMenu = menu.filter(function(item){
            return item.category === "food";
        });
        displayMenu(foodMenu);
    });
}
// デザートだけ表示
const dessertButton = document.getElementById("dessert");

if(dessertButton){
    dessertButton.addEventListener("click", function(){
        const dessertMenu = menu.filter(function(item){
            return item.category === "dessert";
        });
        displayMenu(dessertMenu);
    });
}
// ドリンクだけ表示
const drinkButton = document.getElementById("drink");

if(drinkButton){
    drinkButton.addEventListener("click", function(){
        const drinkMenu = menu.filter(function(item){
            return item.category === "drink";
        });
        displayMenu(drinkMenu);
    });
}



//question  での送信へのメッセージ
function showFormMessage(){
    const message = document.getElementById("form-message");
    if(message){
        message.textContent = "お問い合わせありがとうございます。送信を受け付けました。";
    }
}
const contactForm = document.getElementById("contact-form");

if(contactForm){
    contactForm.addEventListener("submit", function(event){
        event.preventDefault();
        showFormMessage();
        contactForm.reset();
    });
}

