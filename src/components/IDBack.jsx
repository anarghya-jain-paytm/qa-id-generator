import { forwardRef, useEffect, useRef } from 'react';
import JsBarcode from 'jsbarcode';

// FIELD POSITION MAP (Using percentages for perfect responsive scaling)
const POS = {
  barcode: { left: '7%', top: '67.2%', width: '54%', height: '21%' },
  photo: { left: '65%', top: '50%', width: '25%', height: '40%' },
};

const IDBack = forwardRef(function IDBack({ data }, ref) {
  const { idNo = '', photo = null } = data;
  const barcodeRef = useRef(null);

  useEffect(() => {
    if (!barcodeRef.current) return;
    
    const value = idNo.trim() || '0000000000'; 
    
    try {
      // These numbers define the internal line thickness, not the final size.
      // The CSS below handles the responsive scaling!
      JsBarcode(barcodeRef.current, value, {
        format: 'CODE128', 
        width: 2,         
        height: 50,       
        displayValue: false, 
        margin: 0, 
        background: 'transparent', 
        lineColor: '#000',
      });
    } catch (e) {
      console.warn('Barcode error:', e.message);
    }
  }, [idNo]);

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
        containerType: 'inline-size', // Matches the Front component exactly
      }}
    >
      <img 
        src="/QID_Back.png" 
        alt="QID Back" 
        style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover' }} 
        crossOrigin="anonymous" 
      />

      <div className="id-card-overlay" style={{ position: 'absolute', inset: 0 }}>
        
        {/* BARCODE CONTAINER */}
        <div 
          style={{ 
            position: 'absolute', 
            left: POS.barcode.left, 
            top: POS.barcode.top, 
            width: POS.barcode.width, 
            height: POS.barcode.height, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'flex-start', 
            overflow: 'hidden' 
          }}
        >
          <canvas 
            ref={barcodeRef} 
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: 'contain', 
              objectPosition: 'left center' // Anchors the barcode to the left side cleanly
            }} 
          />
        </div>

        {/* PHOTO CONTAINER */}
        {photo && (
          <div 
            style={{ 
              position: 'absolute', 
              left: POS.photo.left, 
              top: POS.photo.top, 
              width: POS.photo.width, 
              height: POS.photo.height, 
              overflow: 'hidden' 
            }}
          >
            <img 
              src={photo} 
              alt="ID Photo" 
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }} 
            />
          </div>
        )}
        
      </div>
    </div>
  );
});

export default IDBack;