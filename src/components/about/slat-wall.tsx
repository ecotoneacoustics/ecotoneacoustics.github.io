import { Photo } from '@/components/ui/photo'
import { getPhoto } from '@/services/projects'

/** The wall of turning slats. Without WebGL 2 its first photo stands there */
export async function SlatWall({ photo }: { photo: string }) {
  const found = await getPhoto(photo)
  return (
    <div className="slats">
      <Photo name={photo} alt={found?.photo.alt} first />
    </div>
  )
}
