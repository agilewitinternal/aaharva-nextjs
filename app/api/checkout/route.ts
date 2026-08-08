import {NextResponse} from "next/server";

type Input={id:string;option?:string;qty:number};
type MenuEntry={name:string;price?:number;options?:Record<string,number>};

// Prices are resolved on the server so a customer cannot change them in the browser.
const menu:Record<string,MenuEntry>={
  paneer:{name:"Paneer Butter Masala",options:{"16 oz":1599,"32 oz":2799}},
  tikka:{name:"Chicken Tikka Masala",options:{"16 oz":1699,"32 oz":2999}},
  biryani:{name:"Hyderabadi Chicken Biryani",price:1799},
  "veg-biryani":{name:"Vegetable Dum Biryani",price:1599},
  tandoori:{name:"Tandoori Chicken",price:1899},
  naan:{name:"Garlic Naan",price:449},
  samosa:{name:"Vegetable Samosa",price:649},
  gulab:{name:"Gulab Jamun",price:599},
};

export async function POST(request:Request){
  try{
    const merchantId=process.env.CLOVER_MERCHANT_ID;
    const privateKey=process.env.CLOVER_ECOM_PRIVATE_KEY;
    const apiBase=process.env.CLOVER_API_BASE||"https://apisandbox.dev.clover.com";
    if(!merchantId||!privateKey)return NextResponse.json({error:"Clover Hosted Checkout is not configured. Add the Clover environment variables to .env.local."},{status:503});

    const {items}=await request.json() as {items:Input[]};
    if(!Array.isArray(items)||!items.length)return NextResponse.json({error:"Cart is empty."},{status:400});
    if(items.length>50)return NextResponse.json({error:"Cart contains too many items."},{status:400});

    const lineItems=items.map(item=>{
      const product=menu[item.id];
      const qty=Number(item.qty);
      if(!product||!Number.isInteger(qty)||qty<1||qty>20)throw new Error("INVALID_CART");
      const price=item.option?product.options?.[item.option]:product.price;
      if(!price)throw new Error("INVALID_CART");
      return {name:item.option?`${product.name} — ${item.option}`:product.name,unitQty:qty,price};
    });

    const cloverResponse=await fetch(`${apiBase.replace(/\/$/,"")}/invoicingcheckoutservice/v1/checkouts`,{
      method:"POST",
      headers:{
        "Authorization":`Bearer ${privateKey}`,
        "X-Clover-Merchant-Id":merchantId,
        "Content-Type":"application/json",
      },
      body:JSON.stringify({customer:{},shoppingCart:{lineItems}}),
      cache:"no-store",
    });
    const data=await cloverResponse.json().catch(()=>null) as {href?:string;message?:string}|null;
    if(!cloverResponse.ok||!data?.href){
      console.error("Clover checkout creation failed",cloverResponse.status,data?.message);
      return NextResponse.json({error:"Clover checkout is temporarily unavailable."},{status:502});
    }
    return NextResponse.json({url:data.href});
  }catch(error){
    if(error instanceof Error&&error.message==="INVALID_CART")return NextResponse.json({error:"The cart contains an invalid item or option."},{status:400});
    console.error("Unable to create Clover checkout",error);
    return NextResponse.json({error:"Unable to start checkout."},{status:500});
  }
}
