import React, { useRef, useState } from 'react';
import { Plus } from 'lucide-react';
// 画像をimport
import アイソ from '../image/アイソ.png';
import アストラ from '../image/アストラ.png';
import ヴァイ from '../image/ヴァイ.png';
import ウェイレイ from '../image/ウェイレイ.png';
import オーメン from '../image/オーメン.png';
import キルジョイ from '../image/キルジョイ.png';
import クローヴ from '../image/クローヴ.png';
import ケイオー from '../image/ケイオー.png';
import ゲッコー from '../image/ゲッコー.png';
import サイファー from '../image/サイファー.png';
import ジェット from '../image/ジェット.png';
import スカイ from '../image/スカイ.png';
import セージ from '../image/セージ.png';
import ソーバ from '../image/ソーバ.png';
import チェンバー from '../image/チェンバー.png';
import デッドロック from '../image/デッドロック.png';
import テホ from '../image/テホ.png';
import ネオン from '../image/ネオン.png';
import ハーパー from '../image/ハーパー.png';
import バイパー from '../image/バイパー.png';
import フェード from '../image/フェード.png';
import フェニックス from '../image/フェニックス.png';
import ブリーチ from '../image/ブリーチ.png';
import ブリムストーン from '../image/ブリムストーン.png';
import ブリムストーンJPG from '../image/ブリムストーン.jpg';
import ヨル from '../image/ヨル.png';
import レイナ from '../image/レイナ.png';
import レイズ from '../image/レイズ.png';
import 選択なし from '../image/選択なし.png';

const imageUrls = [
  { src: アイソ, label: 'アイソ' },
  { src: アストラ, label: 'アストラ' },
  { src: ヴァイ, label: 'ヴァイ' },
  { src: ウェイレイ, label: 'ウェイレイ' },
  { src: オーメン, label: 'オーメン' },
  { src: キルジョイ, label: 'キルジョイ' },
  { src: クローヴ, label: 'クローヴ' },
  { src: ケイオー, label: 'ケイオー' },
  { src: ゲッコー, label: 'ゲッコー' },
  { src: サイファー, label: 'サイファー' },
  { src: ジェット, label: 'ジェット' },
  { src: スカイ, label: 'スカイ' },
  { src: セージ, label: 'セージ' },
  { src: ソーバ, label: 'ソーバ' },
  { src: チェンバー, label: 'チェンバー' },
  { src: デッドロック, label: 'デッドロック' },
  { src: テホ, label: 'テホ' },
  { src: ネオン, label: 'ネオン' },
  { src: ハーパー, label: 'ハーパー' },
  { src: バイパー, label: 'バイパー' },
  { src: フェード, label: 'フェード' },
  { src: フェニックス, label: 'フェニックス' },
  { src: ブリーチ, label: 'ブリーチ' },
  { src: ブリムストーン, label: 'ブリムストーン' },
  { src: ヨル, label: 'ヨル' },
  { src: レイナ, label: 'レイナ' },
  { src: レイズ, label: 'レイズ' },
  { src: 選択なし, label: '選択なし' },
];

type WindowInfo = {
  id: number;
  ref: Window | null;
  currentImage: number;
  isAutoPlaying: boolean;
};

function App() {
  const [windows, setWindows] = useState<WindowInfo[]>([]);
  const windowIdRef = useRef(1);

  // 新しい画像ウィンドウを開く
  const openImageWindow = () => {
    const win = window.open('', '_blank', 'width=600,height=400,scrollbars=no,resizable=yes');
    if (win) {
      // 画像のみを表示するHTML
      win.document.write(`
        <!DOCTYPE html>
        <html lang="ja">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>画像表示</title>
          <style>
            body { background: #ccff99; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; }
            img { max-width: 90vw; max-height: 90vh; border-radius: 16px; transition: opacity 0.5s ease; opacity: 1; }
          </style>
        </head>
        <body>
          <img id="mainImage" src="" alt="画像" />
          <script>
            const mainImage = document.getElementById('mainImage');
            window.addEventListener('message', function(e) {
              if (e.data && e.data.type === 'SET_IMAGE') {
                // フェードアウト
                mainImage.style.opacity = 0;
                setTimeout(() => {
                  mainImage.src = e.data.src;
                }, 250);
              }
            });
            // 画像が切り替わったらフェードイン
            mainImage.addEventListener('load', () => {
              setTimeout(() => {
                mainImage.style.opacity = 1;
              }, 50);
            });
          </script>
        </body>
        </html>
      `);
      win.document.close();
      // 管理リストに追加
      const newId = windowIdRef.current++;
      setWindows(prev => ([
        ...prev,
        { id: newId, ref: win, currentImage: 0, isAutoPlaying: false }
      ]));
      // 初期画像を送信
      setTimeout(() => {
        win.postMessage({ type: 'SET_IMAGE', src: imageUrls[0].src }, '*');
      }, 200);
    }
  };

  // 画像切り替え
  const setImageForWindow = (id: number, imageIdx: number) => {
    setWindows(prev => prev.map(w => {
      if (w.id === id) {
        if (w.ref && !w.ref.closed) {
          w.ref.postMessage({ type: 'SET_IMAGE', src: imageUrls[imageIdx].src }, '*');
        }
        return { ...w, currentImage: imageIdx };
      }
      return w;
    }));
  };

  // 自動再生ON/OFF
  const toggleAutoPlay = (id: number) => {
    setWindows(prev => prev.map(w => {
      if (w.id === id) {
        if (!w.isAutoPlaying) {
          // 開始
          const interval = setInterval(() => {
            setWindows(current => current.map(ww => {
              if (ww.id === id) {
                const nextIdx = (ww.currentImage + 1) % imageUrls.length;
                if (ww.ref && !ww.ref.closed) {
                  ww.ref.postMessage({ type: 'SET_IMAGE', src: imageUrls[nextIdx].src }, '*');
                }
                return { ...ww, currentImage: nextIdx };
              }
              return ww;
            }));
          }, 3000);
          (w as any)._autoPlayInterval = interval;
        } else {
          // 停止
          clearInterval((w as any)._autoPlayInterval);
        }
        return { ...w, isAutoPlaying: !w.isAutoPlaying };
      }
      return w;
    }));
  };

  // ウィンドウが閉じられたらリストから除外
  React.useEffect(() => {
    const timer = setInterval(() => {
      setWindows(prev => prev.filter(w => w.ref && !w.ref.closed));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="text-center w-full max-w-xl">
        <h1 className="text-4xl font-bold text-white mb-8">画像コントローラ</h1>
        <div className="bg-gray-800 p-8 rounded-xl shadow-2xl">
          <h2 className="text-xl text-gray-300 mb-6">新しい画像ウィンドウを開く</h2>
          <button
            onClick={openImageWindow}
            className="group relative inline-flex items-center justify-center p-6 bg-gradient-to-r from-green-400 to-green-600 rounded-full text-white font-semibold text-lg shadow-lg hover:from-green-500 hover:to-green-700 transform hover:scale-105 transition-all duration-300 mb-4"
          >
            <Plus className="w-8 h-8 mr-2" />
            新しいウィンドウを開く
          </button>
          <div className="mt-6 text-sm text-gray-400">
            <p>• 新しいウィンドウには画像のみが表示されます</p>
            <p>• ホーム画面で各ウィンドウの画像を切り替えられます</p>
            <p>• 複数ウィンドウを開くことができます</p>
          </div>
          <div className="mt-8">
            {windows.length === 0 ? (
              <div className="text-gray-500">ウィンドウはまだ開かれていません</div>
            ) : (
              windows.map(w => (
                <div key={w.id} className="bg-white bg-opacity-10 rounded-lg p-4 mb-4 flex flex-col items-center">
                  <div className="mb-2 text-gray-200 font-semibold">ウィンドウID: {w.id}</div>
                  <div className="mb-2">
                    <select
                      className="px-4 py-2 rounded-lg font-semibold shadow text-gray-800 bg-white"
                      value={w.currentImage}
                      onChange={e => setImageForWindow(w.id, Number(e.target.value))}
                    >
                      {imageUrls.map((img, idx) => (
                        <option key={img.src} value={idx}>{img.label}</option>
                      ))}
                    </select>
                  </div>
                  <button
                    className={`px-4 py-2 rounded-lg font-semibold shadow transition-all ${w.isAutoPlaying ? 'bg-red-500 text-white' : 'bg-green-400 text-white'}`}
                    onClick={() => toggleAutoPlay(w.id)}
                  >{w.isAutoPlaying ? '自動再生停止' : '自動再生開始'}</button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;