'use client';
import { useState } from "react";
export default function Home() {
  const [ProcedureCodes, setProcedureCodes] = useState('');
  const [DiagnosisCodes, setDiagnosisCodes] = useState('');
  const [InsurancePlanType, setInsurancePlanType] = useState('');
  const [ProviderNetworkStatus, setProviderNetworkStatus] = useState('');
  const [PatientFinancialTier, setPatientFinancialTier] = useState('');
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault(); setLoading(true); setOutput("");
    try {
      const res = await fetch("/api/generate", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ procedure_codes,diagnosis_codes,insurance_plan_type,provider_network_status,patient_financial_tier }) });
      const data = await res.json(); setOutput(data.result || data.error || "No response");
    } catch(e:any) { setOutput("Error: " + e.message); }
    setLoading(false);
  }
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="w-full max-w-2xl">
          <h1 className="text-3xl font-bold mb-2">AI Insurance Claim Analyzer</h1>
          <p className="text-gray-400 mb-8">AI-powered healthcare tool.</p>
          <form onSubmit={handleGenerate} className="space-y-4">
            <div><label className="block text-sm text-gray-400 mb-1">Procedure Codes</label><input value={ProcedureCodes} onChange={e=>setProcedureCodes(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Diagnosis Codes</label><input value={DiagnosisCodes} onChange={e=>setDiagnosisCodes(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Insurance Plan Type</label><input value={InsurancePlanType} onChange={e=>setInsurancePlanType(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Provider Network Status</label><input value={ProviderNetworkStatus} onChange={e=>setProviderNetworkStatus(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" /></div>
            <div><label className="block text-sm text-gray-400 mb-1">Patient Financial Tier</label><input value={PatientFinancialTier} onChange={e=>setPatientFinancialTier(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-400" /></div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white disabled:opacity-50" style={backgroundColor:"hsl(220,60%,55%)"}>{loading?"Generating...":"Generate"}</button>
          </form>
          {output && <div className="mt-6 p-4 bg-gray-800 border border-gray-700 rounded-lg"><pre className="whitespace-pre-wrap text-sm text-gray-200">{output}</pre></div>}
        </div>
      </div>
    </div>
  );
}