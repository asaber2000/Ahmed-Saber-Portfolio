import { ImageResponse } from 'next/og';

export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          background: 'transparent',
        }}
      >
        {/* المربع الخلفي الأبيض */}
        <div
          style={{
            position: 'absolute',
            bottom: 3,
            right: 3,
            width: 19,
            height: 19,
            backgroundColor: '#ffffff',
            borderRadius: 4,
          }}
        />
        {/* المربع الأمامي باللون المؤسسي */}
        <div
          style={{
            position: 'absolute',
            top: 3,
            left: 3,
            width: 19,
            height: 19,
            backgroundColor: '#4f46e5',
            borderRadius: 4,
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}