import { useState, useRef } from 'react'; //
import html2canvas from 'html2canvas'; //
import jsPDF from 'jspdf'; //
import IDForm from './components/IDForm'; //
import IDFront from './components/IDFront'; //
import IDBack from './components/IDBack'; //

const DEFAULT_DATA = { //
  name: 'Uma Shankar Singh', //
  arabicName: 'أوما شنكر سينغ', //
  idNo: '28035667895', //
  dob: '01/02/1965', //
  expiry: '06/05/2026', //
  nationality: 'INDIA', //
  photo: null, //
};

export default function App() { //
  const [data, setData] = useState(DEFAULT_DATA); //
  const [exporting, setExporting] = useState(false); //
  const frontRef = useRef(); //
  const backRef = useRef(); //

  const exportPDF = async () => { //
    setExporting(true); //
    try { //
      const opts = { scale: 3, useCORS: true, allowTaint: true, backgroundColor: null }; //
      const frontCanvas = await html2canvas(frontRef.current, opts); //
      const backCanvas = await html2canvas(backRef.current, opts); //
      const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: [85.6, 54] }); //
      pdf.addImage(frontCanvas.toDataURL('image/png'), 'PNG', 0, 0, 85.6, 54); //
      pdf.addPage([85.6, 54], 'landscape'); //
      pdf.addImage(backCanvas.toDataURL('image/png'), 'PNG', 0, 0, 85.6, 54); //
      pdf.save(`QID_${data.idNo || 'test'}.pdf`); //
    } catch (err) { //
      console.error('Export failed:', err); //
      alert('Export failed - check console for details.'); //
    } finally { //
      setExporting(false); //
    }
  };

  const exportPNG = async (side) => { //
    setExporting(true); //
    try { //
      const target = side === 'front' ? frontRef.current : backRef.current; //
      const canvas = await html2canvas(target, { scale: 3, useCORS: true, allowTaint: true }); //
      const link = document.createElement('a'); //
      link.download = `QID_${side}_${data.idNo || 'test'}.png`; //
      link.href = canvas.toDataURL('image/png'); //
      link.click(); //
    } finally { //
      setExporting(false); //
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}> {/* */}
      <header style={{ background: 'var(--panel-bg)', borderBottom: '1px solid var(--border)', padding: '0 32px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}> {/* */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}> {/* */}
          <span style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))', borderRadius: '6px', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px' }}></span> {/* */}
          <div>
            <div style={{ fontWeight: 700, fontSize: '15px', letterSpacing: '-0.01em' }}>QID Editor</div> {/* */}
            <div style={{ fontSize: '11px', color: 'var(--text-dim)', letterSpacing: '0.06em' }}>Qatar Residency Permit — Internal Test Tool</div> {/* */}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}> {/* */}
          {['front', 'back'].map((side) => ( //
            <button key={side} onClick={() => exportPNG(side)} disabled={exporting} style={btnStyle('#1e2235', '#e5e7eb')}> {/* */}
              ↓ PNG {side} {/* */}
            </button> //
          ))}
          <button onClick={exportPDF} disabled={exporting} style={btnStyle('linear-gradient(135deg, var(--accent), var(--accent2))', '#000', true)}> {/* */}
            ↓ {exporting ? 'Exporting...' : 'Export PDF'} {/* */}
          </button> //
        </div>
      </header>
      
      <main style={{ display: 'flex', flex: 1, overflow: 'hidden' }}> {/* */}
        <aside style={{ width: '320px', flexShrink: 0, borderRight: '1px solid var(--border)', overflowY: 'auto', padding: '24px 20px' }}> {/* */}
          <IDForm data={data} onChange={setData} onPhotoChange={(photo) => setData((d) => ({ ...d, photo }))} /> {/* */}
        </aside>
        
        <section style={{ flex: 1, overflowY: 'auto', padding: '32px', display: 'flex', flexDirection: 'column', gap: '32px', background: 'radial-gradient(ellipse at 30% 20%, #0d1a2e 0%, var(--dark-bg) 70%)' }}> {/* */}
          <div style={{ maxWidth: '680px' }}> {/* */}
            <CardLabel>Front</CardLabel> {/* */}
            <div className="card-glow" style={{ borderRadius: '10px' }}> {/* */}
              <IDFront ref={frontRef} data={data} /> {/* */}
            </div>
          </div>
          
          <div style={{ maxWidth: '680px' }}> {/* */}
            <CardLabel>Back</CardLabel> {/* */}
            <div className="card-glow" style={{ borderRadius: '10px' }}> {/* */}
              <IDBack ref={backRef} data={data} /> {/* */}
            </div>
          </div>
          
          <DataSummary data={data} /> {/* */}
        </section>
      </main>
    </div>
  );
}

function CardLabel({ children }) { //
  return (
    <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-dim)', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}> {/* */}
      <span style={{ flex: 1, height: '1px', background: 'var(--border)' }} /> {/* */}
      {children} {/* */}
      <span style={{ flex: 1, height: '1px', background: 'var(--border)' }} /> {/* */}
    </div>
  );
}

function DataSummary({ data }) { //
  const rows = [ //
    ['Name', data.name], ['QID No', data.idNo], ['DOB', data.dob], //
    ['Expiry', data.expiry], ['Nationality', data.nationality] //
  ];
  return (
    <div style={{ maxWidth: '680px', background: 'var(--panel-bg)', border: '1px solid var(--border)', borderRadius: '10px', padding: '16px 20px' }}> {/* */}
      <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '12px' }}>Current Values</p> {/* */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px 24px' }}> {/* */}
        {rows.map(([label, val]) => ( //
          <div key={label} style={{ display: 'flex', gap: '8px', alignItems: 'baseline' }}> {/* */}
            <span style={{ fontSize: '11px', color: 'var(--text-dim)', minWidth: '80px' }}>{label}</span> {/* */}
            <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '13px', color: '#e5e7eb', fontWeight: 600 }}> {/* */}
              {val || <span style={{ color: 'var(--border)' }}>—</span>} {/* */}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function btnStyle(bg, color) { //
  return {
    background: bg, color, border: 'none', borderRadius: '6px', padding: '8px 14px', //
    fontSize: '12px', fontWeight: 600, fontFamily: '"DM Sans", sans-serif', cursor: 'pointer', //
    letterSpacing: '0.03em', transition: 'opacity 0.15s', opacity: 1, whiteSpace: 'nowrap', //
  };
}