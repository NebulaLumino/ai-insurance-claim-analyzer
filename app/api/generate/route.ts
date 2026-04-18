import { NextRequest, NextResponse } from 'next/server';
let _c:any=null;
async function getC() { if(!_c){const{default:O}=await import('openai');_c=new O({apiKey:process.env.OPENAI_API_KEY,baseURL:'https://api.deepseek.com/v1'});} return _c; }
export async function POST(req:NextRequest){
  try{const body=await req.json();const c=await getC();
  const comp=await c.chat.completions.create({model:'deepseek-chat',messages:[{role:'user',content:'You are a medical billing specialist. Analyze insurance claims for errors, coverage, and reimbursement optimization. Data: '+JSON.stringify(body)}]});
  return NextResponse.json({result:comp.choices[0].message.content});}
  catch(e:any){return NextResponse.json({error:e.message},{status:500});}
}