import { useAuth } from '../context/AuthContext'
import { SectionIntro } from '../components/common/UI'

export default function ChildrenPage() {
  const { user } = useAuth()
  const children = user?.children || []

  return (
    <>
      <SectionIntro eyebrow="FAMILY" title="My children" text="Follow attendance, results, fees and learning progress." />
      {children.length ? (
        <div className="child-grid">
          {children.map(child => (
            <div className="card child-row" key={child.id}>
              <div className="avatar green">{child.name?.charAt(0)?.toUpperCase() || 'S'}</div>
              <div>
                <strong>{child.name}</strong>
                <span>{child.className || (child.std ? `Class ${child.std}${child.division ? ` · Division ${child.division}` : ''}` : 'Class not assigned')}</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="notice-empty">
          <h3>No children linked to your account</h3>
          <p>Please contact the principal to link your child’s student account.</p>
        </div>
      )}
    </>
  )
}
