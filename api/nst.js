/**
 * PicoArt v8 - Vercel Serverless Function
 * Hugging Face Spaces API 호출
 */

export default async function handler(req, res) {
    // CORS 설정
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader(
        'Access-Control-Allow-Headers',
        'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
    );

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { token, photoBase64, styleBase64 } = req.body;

        if (!token || !photoBase64 || !styleBase64) {
            return res.status(400).json({ 
                error: 'Missing required fields',
                message: 'token, photoBase64, styleBase64가 필요합니다.'
            });
        }

        console.log('🎨 NST 요청 시작...');
        console.log('📸 Photo size:', (photoBase64.length * 0.75 / 1024 / 1024).toFixed(2), 'MB');
        console.log('🖼️ Style size:', (styleBase64.length * 0.75 / 1024 / 1024).toFixed(2), 'MB');

        // Hugging Face Spaces API 호출
        const HF_SPACE_URL = 'https://huggingface.co/spaces/PhoenixNST/neural-style-transfer';
        
        // Base64를 Blob으로 변환
        const photoBlob = Buffer.from(photoBase64, 'base64');
        const styleBlob = Buffer.from(styleBase64, 'base64');

        // FormData 생성
        const FormData = require('form-data');
        const form = new FormData();
        form.append('content_image', photoBlob, { filename: 'photo.jpg', contentType: 'image/jpeg' });
        form.append('style_image', styleBlob, { filename: 'style.jpg', contentType: 'image/jpeg' });

        // API 호출
        const response = await fetch(`${HF_SPACE_URL}/api/predict`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                ...form.getHeaders()
            },
            body: form
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('HF API 에러:', errorText);
            throw new Error(`Hugging Face API 오류: ${response.status}`);
        }

        const result = await response.json();
        
        console.log('✅ NST 완료!');

        // 결과 이미지 URL 반환
        return res.status(200).json({
            success: true,
            imageUrl: result.data?.[0] || result.output,
            message: '변환 완료!'
        });

    } catch (error) {
        console.error('❌ NST 에러:', error);
        return res.status(500).json({
            error: error.message,
            message: 'Neural Style Transfer 실패'
        });
    }
}
