import { Link } from 'react-router'
import { FileQuestion } from 'lucide-react'
import { Card } from '@/components/ui/card'

export function NotFound() { return <Card className="panel empty-state"><FileQuestion size={38} /><h1>Sayfa bulunamadı</h1><p>Bu adres QUANTURA proje alanında bulunmuyor.</p><Link to="/" className="text-link">Genel bakışa dön →</Link></Card> }
