import { useParams } from 'react-router-dom'

export default function ItemDetailsPage() {
  const { id } = useParams()

  return <h1>Szczegóły ogłoszenia: {id}</h1>
}
