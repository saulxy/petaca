import React from 'react';
import { IonGrid, IonRow, IonCol } from '@ionic/react';

/**
 * Reusable Skeleton primitive with subtle shimmer and pulse effect.
 */
interface SkeletonBoxProps {
  width?: string;
  height?: string;
  borderRadius?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const SkeletonBox: React.FC<SkeletonBoxProps> = ({
  width = '100%',
  height = '16px',
  borderRadius = '8px',
  className = '',
  style
}) => (
  <div
    className={`skeleton-shimmer ${className}`}
    style={{
      width,
      height,
      borderRadius,
      ...style
    }}
  />
);

/**
 * Subtle syncing banner shown at the top of skeleton views while connecting to Firebase.
 */
export const SyncingBanner: React.FC = () => (
  <div className="skeleton-sync-banner">
    <span className="skeleton-sync-dot" />
    <span>Fetching live data from Firebase...</span>
  </div>
);

/**
 * Full-view Skeleton for DashboardTab (Metrics + Recent Sales + Active Inventory Spotlight)
 */
export const DashboardSkeleton: React.FC = () => (
  <>
    <SyncingBanner />
    <IonRow>
      {[1, 2, 3].map((idx) => (
        <IonCol size="12" sizeSm="6" sizeLg="4" key={idx}>
          <div className="metric-card skeleton-card">
            <SkeletonBox width="45%" height="14px" style={{ marginBottom: '12px' }} />
            <SkeletonBox width="65%" height="34px" style={{ marginBottom: '12px' }} />
            <SkeletonBox width="50%" height="14px" />
          </div>
        </IonCol>
      ))}
    </IonRow>

    <IonRow className="ion-margin-top">
      {/* Recent Sales Activity Feed Skeleton */}
      <IonCol size="12" sizeLg="4">
        <div
          className="skeleton-card"
          style={{
            background: 'var(--app-card-bg)',
            border: '1px solid var(--app-card-border)',
            borderRadius: '16px',
            padding: '20px',
            height: '100%'
          }}
        >
          <SkeletonBox width="55%" height="20px" style={{ marginBottom: '18px' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[1, 2, 3, 4].map((idx) => (
              <div
                key={idx}
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--app-card-border)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <SkeletonBox width="36px" height="36px" borderRadius="8px" style={{ flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <SkeletonBox width="80%" height="14px" style={{ marginBottom: '8px' }} />
                  <SkeletonBox width="55%" height="11px" />
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0, width: '64px' }}>
                  <SkeletonBox width="100%" height="15px" style={{ marginBottom: '6px' }} />
                  <SkeletonBox width="80%" height="11px" style={{ marginLeft: 'auto' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </IonCol>

      {/* Active Items Spotlight Skeleton */}
      <IonCol size="12" sizeLg="8">
        <div
          className="skeleton-card"
          style={{
            background: 'var(--app-card-bg)',
            border: '1px solid var(--app-card-border)',
            borderRadius: '16px',
            padding: '20px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <SkeletonBox width="200px" height="20px" />
            <SkeletonBox width="120px" height="14px" />
          </div>

          <IonGrid style={{ padding: 0 }}>
            <IonRow>
              {[1, 2, 3, 4].map((idx) => (
                <IonCol size="12" sizeSm="6" key={idx}>
                  <div className="inventory-card skeleton-card">
                    <SkeletonBox width="100%" height="180px" borderRadius="0" />
                    <div className="inventory-body">
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                          <SkeletonBox width="80px" height="20px" borderRadius="4px" />
                          <SkeletonBox width="65px" height="20px" borderRadius="6px" />
                        </div>
                        <SkeletonBox width="92%" height="16px" style={{ marginBottom: '8px' }} />
                        <SkeletonBox width="65%" height="16px" />
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '14px' }}>
                        <SkeletonBox width="80px" height="26px" />
                        <SkeletonBox width="70px" height="24px" borderRadius="6px" />
                      </div>
                    </div>
                  </div>
                </IonCol>
              ))}
            </IonRow>
          </IonGrid>
        </div>
      </IonCol>
    </IonRow>
  </>
);

/**
 * Full-view Skeleton for InventoryTab (supports both Grid and List layout structures)
 */
export const InventorySkeleton: React.FC<{ viewMode?: 'grid' | 'list' }> = ({ viewMode = 'grid' }) => (
  <>
    <SyncingBanner />
    {viewMode === 'grid' ? (
      <IonGrid style={{ padding: 0 }}>
        <IonRow>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((idx) => (
            <IonCol size="12" sizeSm="6" sizeMd="4" sizeLg="3" key={idx}>
              <div className="inventory-card skeleton-card">
                <SkeletonBox width="100%" height="180px" borderRadius="0" />
                <div className="inventory-body">
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                      <SkeletonBox width="64px" height="22px" borderRadius="20px" />
                      <SkeletonBox width="68px" height="22px" borderRadius="6px" />
                    </div>
                    <SkeletonBox width="90px" height="18px" borderRadius="4px" style={{ marginBottom: '10px' }} />
                    <SkeletonBox width="95%" height="16px" style={{ marginBottom: '8px' }} />
                    <SkeletonBox width="70%" height="16px" />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '16px' }}>
                    <div style={{ width: '90px' }}>
                      <SkeletonBox width="70%" height="12px" style={{ marginBottom: '6px' }} />
                      <SkeletonBox width="100%" height="26px" />
                    </div>
                    <SkeletonBox width="72px" height="26px" borderRadius="6px" />
                  </div>
                </div>
              </div>
            </IonCol>
          ))}
        </IonRow>
      </IonGrid>
    ) : (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {[1, 2, 3, 4, 5, 6].map((idx) => (
          <div
            key={idx}
            className="skeleton-card"
            style={{
              background: 'var(--app-card-bg)',
              border: '1px solid var(--app-card-border)',
              borderRadius: '12px',
              padding: '12px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px'
            }}
          >
            <SkeletonBox width="60px" height="60px" borderRadius="8px" style={{ flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <SkeletonBox width="58px" height="20px" borderRadius="20px" />
                <SkeletonBox width="85px" height="18px" borderRadius="4px" />
                <SkeletonBox width="60px" height="20px" borderRadius="6px" />
              </div>
              <SkeletonBox width="75%" height="16px" />
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0, width: '95px' }}>
              <SkeletonBox width="80%" height="22px" style={{ marginBottom: '6px', marginLeft: 'auto' }} />
              <SkeletonBox width="100%" height="14px" />
            </div>
          </div>
        ))}
      </div>
    )}
  </>
);

/**
 * Full-view Skeleton for BinsTab
 */
export const BinsSkeleton: React.FC = () => (
  <>
    <SyncingBanner />
    <IonRow>
      {[1, 2, 3, 4, 5, 6].map((idx) => (
        <IonCol size="12" sizeSm="6" sizeLg="4" key={idx}>
          <div
            className="metric-card skeleton-card"
            style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <SkeletonBox width="44px" height="44px" borderRadius="12px" />
                <SkeletonBox width="68px" height="24px" borderRadius="6px" />
              </div>
              <SkeletonBox width="50%" height="22px" style={{ marginBottom: '8px' }} />
              <SkeletonBox width="65%" height="15px" style={{ marginBottom: '12px' }} />
              <SkeletonBox width="90%" height="14px" style={{ marginBottom: '6px' }} />
              <SkeletonBox width="70%" height="14px" style={{ marginBottom: '16px' }} />
            </div>
            <div>
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--app-card-border)',
                  borderRadius: '10px',
                  padding: '10px 12px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div style={{ width: '45%' }}>
                  <SkeletonBox width="80%" height="11px" style={{ marginBottom: '6px' }} />
                  <SkeletonBox width="90%" height="20px" />
                </div>
                <div style={{ width: '40%', textAlign: 'right' }}>
                  <SkeletonBox width="80%" height="11px" style={{ marginBottom: '6px', marginLeft: 'auto' }} />
                  <SkeletonBox width="85%" height="18px" style={{ marginLeft: 'auto' }} />
                </div>
              </div>
            </div>
          </div>
        </IonCol>
      ))}
    </IonRow>
  </>
);

/**
 * Full-view Skeleton for SalesTab (Summary Metrics + Completed Transactions Ledger Table)
 */
export const SalesSkeleton: React.FC = () => (
  <>
    <SyncingBanner />
    <IonRow className="ion-margin-bottom">
      {[1, 2, 3, 4].map((idx) => (
        <IonCol size="12" sizeSm="6" sizeLg="3" key={idx}>
          <div className="metric-card skeleton-card">
            <SkeletonBox width="44px" height="44px" borderRadius="12px" style={{ marginBottom: '12px' }} />
            <SkeletonBox width="65%" height="14px" style={{ marginBottom: '10px' }} />
            <SkeletonBox width="55%" height="32px" style={{ marginBottom: '10px' }} />
            <SkeletonBox width="75%" height="13px" />
          </div>
        </IonCol>
      ))}
    </IonRow>

    <IonRow>
      <IonCol size="12">
        <div
          className="skeleton-card"
          style={{
            background: 'var(--app-card-bg)',
            border: '1px solid var(--app-card-border)',
            borderRadius: '16px',
            padding: '20px'
          }}
        >
          <SkeletonBox width="260px" height="22px" style={{ marginBottom: '20px' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[1, 2, 3, 4, 5].map((idx) => (
              <div
                key={idx}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '90px 2fr 1fr 80px 80px 80px 80px 95px',
                  gap: '12px',
                  alignItems: 'center',
                  paddingBottom: '14px',
                  borderBottom: '1px solid var(--app-card-border)'
                }}
              >
                <SkeletonBox width="80px" height="14px" />
                <div>
                  <SkeletonBox width="85%" height="15px" style={{ marginBottom: '6px' }} />
                  <SkeletonBox width="90px" height="14px" borderRadius="4px" />
                </div>
                <SkeletonBox width="75%" height="14px" />
                <SkeletonBox width="65px" height="16px" style={{ marginLeft: 'auto' }} />
                <SkeletonBox width="55px" height="14px" style={{ marginLeft: 'auto' }} />
                <SkeletonBox width="55px" height="14px" style={{ marginLeft: 'auto' }} />
                <SkeletonBox width="55px" height="14px" style={{ marginLeft: 'auto' }} />
                <SkeletonBox width="75px" height="24px" borderRadius="6px" style={{ marginLeft: 'auto' }} />
              </div>
            ))}
          </div>
        </div>
      </IonCol>
    </IonRow>
  </>
);
