import { render, screen } from '@testing-library/react';

import { StandalonePageHeader } from '~/pages/page-layout/StandalonePageHeader';

let mockNavigationMenuItems: { pageLayoutId: string; name: string }[] = [];

jest.mock('@/ui/utilities/state/jotai/hooks/useAtomStateValue', () => ({
  useAtomStateValue: (atom: { key: string }) =>
    atom.key === 'navigationMenuItemsSelector' ? mockNavigationMenuItems : false,
}));

jest.mock(
  '@/navigation-menu-item/common/states/navigationMenuItemsSelector',
  () => ({
    navigationMenuItemsSelector: { key: 'navigationMenuItemsSelector' },
  }),
);

jest.mock(
  '@/layout-customization/states/isLayoutCustomizationModeEnabledState',
  () => ({
    isLayoutCustomizationModeEnabledState: {
      key: 'isLayoutCustomizationModeEnabledState',
    },
  }),
);

jest.mock('@/command-menu-item/components/StandalonePageCommandMenu', () => ({
  StandalonePageCommandMenu: () => null,
}));

jest.mock('@/side-panel/components/SidePanelToggleButton', () => ({
  SidePanelToggleButton: () => null,
}));

jest.mock('@/ui/layout/page/components/PageCardHeader', () => ({
  PageCardHeader: ({ title }: { title: string }) => (
    <div data-testid="page-card-header">{title}</div>
  ),
}));

jest.mock('@/ui/utilities/page-title/components/PageTitle', () => ({
  PageTitle: ({ title }: { title: string }) => (
    <div data-testid="page-title">{title}</div>
  ),
}));

jest.mock('twenty-ui/icon/provider', () => ({
  useIcons: () => ({ getIcon: () => null }),
}));

jest.mock('twenty-ui/theme', () => ({
  useTheme: () => ({ icon: { size: { md: 20 } } }),
}));

describe('StandalonePageHeader', () => {
  it("sets the page title to the standalone page's name", () => {
    mockNavigationMenuItems = [
      { pageLayoutId: 'page-layout-id', name: 'Reports' },
    ];

    render(<StandalonePageHeader pageLayoutId="page-layout-id" />);

    expect(screen.getByTestId('page-title').textContent).toBe('Reports');
    expect(screen.getByTestId('page-card-header').textContent).toBe('Reports');
  });

  it('sets no page title when the navigation menu item has no name', () => {
    mockNavigationMenuItems = [{ pageLayoutId: 'page-layout-id', name: '' }];

    render(<StandalonePageHeader pageLayoutId="page-layout-id" />);

    expect(screen.queryByTestId('page-title')).toBeNull();
  });
});
