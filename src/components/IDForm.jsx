import { useRef, useState } from 'react';

const Field = ({ label, name, value, onChange, onBlur, placeholder, type = 'text', dir, error, errorMsg }) => {
  return (
    <div style={{ marginBottom: '14px' }}>
      <label className="qa-label" style={error ? { color: '#ef4444' } : {}}>{label}</label>
      <input
        className="qa-input"
        style={error ? { borderColor: '#ef4444', outline: 'none', boxShadow: '0 0 0 2px rgba(239, 68, 68, 0.1)' } : {}}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur} 
        placeholder={placeholder}
        dir={dir}
        autoComplete="off"
      />
      {error && <div style={{ color: '#ef4444', fontSize: '11px', marginTop: '4px', fontWeight: 'bold' }}>{errorMsg}</div>}
    </div>
  );
};

export default function IDForm({ data, onChange, onPhotoChange }) {
  const fileRef = useRef();
  const [isTranslating, setIsTranslating] = useState(false);

  const handle = (e) => {
    onChange({ ...data, [e.target.name]: e.target.value });
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => onPhotoChange(ev.target.result);
    reader.readAsDataURL(file);
  };

  // --- FIXED: Auto-Translate with period AND parenthesis removal ---
  const handleNameBlur = async () => {
    if (!data.name) return; 
    
    setIsTranslating(true); 
    
    try {
      const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(data.name)}&langpair=en|ar`);
      const json = await res.json();
      
      let translatedText = json?.responseData?.translatedText;
      
      if (translatedText) {
        // This regex /[().]/g finds any '(', ')', or '.' anywhere in the text and deletes them!
        translatedText = translatedText.replace(/[().]/g, '').trim();
        
        onChange({ ...data, arabicName: translatedText });
      }
    } catch (err) {
      console.warn("Auto-translate failed. Ad-blocker or network issue.", err);
    } finally {
      setIsTranslating(false); 
    }
  };

  const loadPreset = (type) => {
    const currentYear = new Date().getFullYear();
    if (type === 'expired') {
      onChange({ ...data, expiry: '01/01/2020' });
    } else if (type === 'minor') {
      onChange({ ...data, dob: `05/05/${currentYear - 10}` });
    } else if (type === 'long') {
      onChange({ 
        ...data, 
        name: 'Christopher Alexander Bartholomew Winchester III', 
        arabicName: 'كريستوفر ألكساندر بارثولوميو وينشستر الثالث' 
      });
    } else if (type === 'reset') {
      onChange({ 
        ...data, 
        idNo: '28035667895', dob: '01/02/1965', expiry: '06/05/2026', 
        name: 'Uma Shankar Singh', arabicName: 'أوما شنكر سينغ' 
      });
    }
  };

  const isQidInvalid = data.idNo.length > 0 && !/^\d{11}$/.test(data.idNo);
  
  const parseDate = (d) => {
    const p = d.split('/');
    return p.length === 3 ? new Date(`${p[2]}-${p[1]}-${p[0]}`) : null;
  };
  const dobDate = parseDate(data.dob);
  const expDate = parseDate(data.expiry);
  const isDateInvalid = (dobDate && expDate) ? expDate <= dobDate : false;

  return (
    <div
      style={{
        background: 'var(--panel-bg)',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        gap: 0,
        height: '100%',
        overflowY: 'auto',
      }}
    >
      <p className="section-title" style={{ marginBottom: '8px' }}>QA Presets</p>
      <div style={{ display: 'flex', gap: '6px', marginBottom: '24px', flexWrap: 'wrap' }}>
        {['expired', 'minor', 'long', 'reset'].map(preset => (
          <button 
            key={preset} 
            onClick={() => loadPreset(preset)}
            style={{
              background: '#1e2235', color: '#e5e7eb', border: 'none', borderRadius: '4px',
              padding: '6px 10px', fontSize: '11px', cursor: 'pointer', textTransform: 'capitalize'
            }}
          >
            {preset}
          </button>
        ))}
      </div>

      <p className="section-title">Front of Card</p>
      
      <Field 
        label="Full Name (English)" 
        name="name" 
        value={data.name} 
        onChange={handle} 
        onBlur={handleNameBlur} 
        placeholder="e.g. Uma Shankar Singh" 
      />
      
      <Field 
        label={isTranslating ? "Arabic Name (Translating... )" : "Arabic Name"} 
        name="arabicName" 
        value={data.arabicName} 
        onChange={handle} 
        placeholder="أوما شنكر سينغ" 
        dir="rtl" 
      />
      
      <Field 
        label="QID Number (ID.No)" name="idNo" value={data.idNo} onChange={handle} placeholder="28035667895" 
        error={isQidInvalid} errorMsg="QID must be exactly 11 digits." 
      />
      
      <Field label="Date of Birth (DD/MM/YYYY)" name="dob" value={data.dob} onChange={handle} placeholder="01/02/1965" />
      
      <Field 
        label="Expiry Date (DD/MM/YYYY)" name="expiry" value={data.expiry} onChange={handle} placeholder="06/05/2026" 
        error={isDateInvalid} errorMsg="Expiry date cannot be before Date of Birth."
      />
      
      <Field label="Nationality (English)" name="nationality" value={data.nationality} onChange={handle} placeholder="INDIA" />

      <p className="section-title" style={{ marginTop: '24px' }}>Photo</p>
      <div
        onClick={() => fileRef.current.click()}
        style={{
          border: '2px dashed var(--border)',
          borderRadius: '8px',
          padding: '20px',
          textAlign: 'center',
          cursor: 'pointer',
          transition: 'border-color 0.2s, background 0.2s',
          background: data.photo ? 'rgba(0,212,255,0.04)' : 'transparent',
        }}
        onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
        onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
      >
        {data.photo ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
            <img src={data.photo} alt="Preview" style={{ width: 72, height: 90, objectFit: 'cover', borderRadius: '4px', border: '2px solid var(--accent)' }} />
            <span style={{ fontSize: '12px', color: 'var(--text-dim)' }}>Click to replace photo</span>
          </div>
        ) : (
          <div style={{ color: 'var(--text-dim)', fontSize: '13px' }}>
            <div>Click to upload face photo</div>
            <div style={{ fontSize: '11px', marginTop: '4px', opacity: 0.6 }}>JPG, PNG passport-style recommended</div>
          </div>
        )}
        <input ref={fileRef} type="file" accept="image/*" onChange={handlePhoto} style={{ display: 'none' }} />
      </div>
      
      {data.photo && (
        <button
          onClick={() => onPhotoChange(null)}
          style={{
            marginTop: '8px', background: 'transparent', border: '1px solid #3b1a1a',
            borderRadius: '6px', color: '#f87171', fontSize: '12px', padding: '6px',
            cursor: 'pointer', width: '100%',
          }}
        >
          Remove photo
        </button>
      )}
    </div>
  );
}