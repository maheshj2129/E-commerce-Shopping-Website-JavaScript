const div = document.getElementById("div");
const storeData = [];
const ApiData = async () => {
  const res = await fetch("https://fakestoreapi.com/products");
  const data = await res.json();
  console.log(data);
  storeData.push(...data);
  Displaydata(data);

};
ApiData();
console.log(storeData);


const Displaydata = (data) => {
  const button = document.getElementById("myButton");
  const screenWidth = window.screen.width;
  if (screenWidth <750) {
    button.disabled = true;
  }
  const div2 = document.createElement("div");
  div2.className = "demo";
  data.forEach((element) => {
    div2.innerHTML += ` <div class="card">
            <div class="m">
                <img src="${element.image}" alt="">
            </div>
            <div class="pa" data="0" data-="12">
            <p class="line-clamp">
${element.title}</p>
<p id="outpu" style="font-size: 18px;">
                    ${element.category}
                </p>
                <p style="color:#4bd13adc ;font-size:22px">$${element.price}</p>
        
                <div class="bt">
                    <button class="btn2" id="myButton"  onclick="Dis(${element.id})">View Details</button><button class="btn3" onclick="data('${element.title}','${element.price}')"> Add to Card</button>
                </div>
            </div>
            </div>`;
          });
          
          div.appendChild(div2);
        };
        const countid = document.getElementById("countid");
        c = 0;
        const data = (title, price) => {
  alert(`Added "${title}" to cart!  \n` + ` Price : $${price}`);
  countid.textContent = ++c;
};
const pop = document.getElementById('opo');
const demo = document.getElementById('demo');
const lis = () => {
  pop.classList.toggle('maindivdata');
  pop.classList.toggle('dta');

}
  


const Dis = (id) => {
  pop.classList.toggle('maindivdata');
  pop.classList.toggle('dta');

  const product = storeData.find(item => item.id === id);

  const divpop = document.createElement("div");
  divpop.className = "pop";

  divpop.innerHTML = `
    <div style="float: right; padding-right: 20px; padding-top: 10px; font-size: 25px; font-family: Poppins, sans-serif; cursor: pointer; font-weight: bold;" class="d" onclick="lis()">
      <i class="bi bi-x-lg" ></i>
    </div>
    <div class="middilecard">
      <img src="${product.image}" alt="">
      <div class="dispop">
        <p>Id: ${product.id}</p>
        <p class="line-clamp">Title: ${product.title}</p>
        <p class="line-clamp"> Category: ${product.category}</p>
        <p>Price: $${product.price}</p>
        <p class="line-clamp">Description: ${product.description}</p>
        <button class="btn3" onclick="data('${product.title}', '${product.price}')" style="float:right;
             margin-top: 48px;">Add to Cart</button>
      </div>
    </div>`;

  pop.innerHTML = ""; 
  pop.append(divpop);
};


const filterData = () => {

      const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    const checkedValues = [];

    checkboxes.forEach(res => {
        if (res.checked) {
            checkedValues.push(res.value);
        }
    })
  console.log(checkedValues);


  const filtered = checkedValues.length === 0
    ? storeData
    : storeData.filter(item =>
      checkedValues.includes(item.category)
    );
  
    div.innerHTML = "";
  Displaydata(filtered);
};
