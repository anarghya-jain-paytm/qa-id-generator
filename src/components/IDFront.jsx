import { forwardRef } from 'react';

// FIELD POSITIONS & SIZES (Reverted back to CQW)
const FIELDS = {
idNo: { left: '19%', top: '29.5%', fontSize: '3.4cqw' },
dob: { left: '20%', top: '38%', fontSize: '3.4cqw' },
expiry: { left: '20%', top: '46.5%', fontSize: '3.4cqw' },
natArabic: { left: '37%', top: '56%', fontSize: '3.0cqw' },
nationality: { left: '26%', top: '63%', fontSize: '3.4cqw' },
arabicName: { right: '8%', top: '80.5%', fontSize: '2.8cqw' },
nameEn: { left: '13%', top: '91%', fontSize: '3.2cqw' },
};

const PHOTO = { left: '71%', top: '30%', width: '25%', height: '45%' };

const IDFront = forwardRef(function IDFront({ data }, ref) {
  const { name = '', arabicName = '', idNo = '', dob = '', expiry = '', nationality = '', photo = null } = data;

  const txt = (extra = {}) => ({
    position: 'absolute',
    fontFamily: '"Arial Black", Arial, sans-serif',
    fontWeight: '900',
    color: '#111',
    lineHeight: 1,
    whiteSpace: 'nowrap',
    ...extra,
  });

  const f = FIELDS;

  return (
    <div
      ref={ref}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '85.6/54',
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 8px 40px rgba(0,0,0,0.5)',
        containerType: 'inline-size', // Brought this back to enable cqw!
      }}
    >
      <img 
        src="/QID_Front.png" 
        alt="QID Front"
        style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover' }}
        crossOrigin="anonymous"
      />

      <div className="id-card-overlay" style={{ position: 'absolute', inset: 0 }}>
        <span style={{ ...txt(), left: f.idNo.left, top: f.idNo.top, fontSize: f.idNo.fontSize }}>{idNo}</span>
        <span style={{ ...txt(), left: f.dob.left, top: f.dob.top, fontSize: f.dob.fontSize }}>{dob}</span>
        <span style={{ ...txt(), left: f.expiry.left, top: f.expiry.top, fontSize: f.expiry.fontSize }}>{expiry}</span>
        <span style={{ ...txt({ fontFamily: 'Arial, sans-serif', fontWeight: '700' }), left: f.natArabic.left, top: f.natArabic.top, fontSize: f.natArabic.fontSize, direction: 'rtl', transform: 'translateX(-50%)' }}>{getNationalityArabic(nationality)}</span>
        <span style={{ ...txt(), left: f.nationality.left, top: f.nationality.top, fontSize: f.nationality.fontSize }}>{nationality.toUpperCase()}</span>
        
        {/* Reverted back to right-side anchoring for Arabic */}
        <span style={{ ...txt({ fontFamily: 'Arial, sans-serif', fontWeight: '700', color: '#1a1a1a' }), right: f.arabicName.right, top: f.arabicName.top, fontSize: f.arabicName.fontSize, direction: 'rtl', textAlign: 'right' }}>{arabicName}</span>
        <span style={{ ...txt({ color: '#111' }), left: f.nameEn.left, top: f.nameEn.top, fontSize: f.nameEn.fontSize }}>{name}</span>

        {photo && (
          <div style={{ position: 'absolute', left: PHOTO.left, top: PHOTO.top, width: PHOTO.width, height: PHOTO.height, overflow: 'hidden' }}>
            <img src={photo} alt="ID Photo" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }} />
          </div>
        )}
      </div>
    </div>
  );
});

function getNationalityArabic(nat) {
  const map = {
    INDIA: 'الهند', PAKISTAN: 'باكستان', PHILIPPINES: 'الفلبين',
    NEPAL: 'نيبال', BANGLADESH: 'بنغلاديش', SRI_LANKA: 'سريلانكا',
    EGYPT: 'مصر', JORDAN: 'الأردن', LEBANON: 'لبنان',
    USA: 'الولايات المتحدة', UK: 'المملكة المتحدة',
    QATAR: 'قطر',
  };
  return map[nat?.toUpperCase()] || nat;
}

export default IDFront;