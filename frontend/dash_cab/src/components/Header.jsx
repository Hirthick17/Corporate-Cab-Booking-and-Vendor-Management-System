import React from 'react';
import { useLocation } from 'react-router-dom';

const Header = ({ 
  title, 
  subtitle, 
  breadcrumbs = [], 
  actions = [], 
  showBreadcrumbs = true 
}) => {
  const location = useLocation();

  const getDefaultBreadcrumbs = () => {
    const pathSegments = location.pathname.split('/').filter(segment => segment);
    return pathSegments.map((segment, index) => ({
      label: segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' '),
      path: '/' + pathSegments.slice(0, index + 1).join('/'),
      active: index === pathSegments.length - 1
    }));
  };

  const breadcrumbItems = breadcrumbs.length > 0 ? breadcrumbs : getDefaultBreadcrumbs();

  return (
    <div className="header bg-white border-bottom shadow-sm py-3 mb-4">
      <div className="container-fluid">
        <div className="row align-items-center">
          <div className="col">
            {/* Breadcrumbs */}
            {showBreadcrumbs && breadcrumbItems.length > 0 && (
              <nav aria-label="breadcrumb" className="mb-2">
                <ol className="breadcrumb mb-0">
                  <li className="breadcrumb-item">
                    <a href="/" className="text-decoration-none">
                      <i className="fas fa-home me-1"></i>
                      Home
                    </a>
                  </li>
                  {breadcrumbItems.map((item, index) => (
                    <li 
                      key={index} 
                      className={`breadcrumb-item ${item.active ? 'active' : ''}`}
                      aria-current={item.active ? 'page' : undefined}
                    >
                      {item.active ? (
                        item.label
                      ) : (
                        <a href={item.path} className="text-decoration-none">
                          {item.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>
            )}

            {/* Title and Subtitle */}
            <div className="d-flex align-items-center">
              <div>
                <h1 className="h3 mb-1 fw-bold text-white">
                  {title || 'Dashboard'}
                </h1>
                {subtitle && (
                  <p className="text-white-50 mb-0 small">
                    {subtitle}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          {actions.length > 0 && (
            <div className="col-auto">
              <div className="d-flex gap-2">
                {actions.map((action, index) => (
                  <button
                    key={index}
                    className={`btn ${action.variant || 'btn-primary'} ${action.size || 'btn-sm'}`}
                    onClick={action.onClick}
                    disabled={action.disabled}
                    type={action.type || 'button'}
                  >
                    {action.icon && (
                      <i className={`${action.icon} me-1`}></i>
                    )}
                    {action.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header; 