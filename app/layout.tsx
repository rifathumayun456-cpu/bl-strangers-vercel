import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title:'BL STRANGERS — Anonymous Campus Chat', description:'Anonymous text chat for Government Brajalal College students.', robots:{index:false,follow:false} };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="bn"><body>{children}</body></html>}
