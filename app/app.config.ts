export default defineAppConfig({
  ui: {
    colors: {
      primary: 'blue',
      neutral: 'gray',
      success: 'green',
      secondary: 'gray'
    },
    button: {
      slots: {
        base: 'cursor-pointer'
      },
      variants: {
        size: {
          '3xl': {
          }
        }
      }
    },
    dashboardPanel: {
      slots: {
        body: 'bg-[#EFF3F6] dark:bg-gray-900'
      }
    },
    dashboardNavbar: {
      slots: {
        root: 'bg-white dark:bg-[#121D30] border-b-0',
        right: 'gap-3',
        title: 'text-2xl font-medium'
      }
    },
    dashboardSidebar: {
      slots: {
        root: 'relative hidden lg:flex flex-col min-h-svh min-w-20 w-(--width) shrink-0 bg-[#121D30]'
      }
    },
    navigationMenu: {
      slots: {
        link: 'text-base',
        linkLabel: 'text-white'
      },
      variants: {
        orientation: {
          vertical: {
            root: 'flex-col',
            link: 'flex-row px-3.5 py-2.5 before:inset-y-px before:inset-x-0',
            childLabel: 'px-1.5 py-0.5',
            childLink: 'p-1.5 gap-1.5 before:inset-y-px before:inset-x-0'
          }
        },
        active: {
          true: {
            link: 'bg-[#202B3C] after:absolute after:top-1/2 after:-translate-y-1/2 after:right-0 after:w-[5px] after:h-9/10 after:bg-primary after:rounded-[50px_0_0_50px]',
            childLink: 'before:bg-white/6 text-highlighted ',
            childLinkIcon: 'text-default'
          }
        }
      },
      compoundVariants: [
        {
          orientation: 'vertical',
          class: {
            linkLeadingIcon: 'text-white/50'
          }
        },
        {
          orientation: 'vertical',
          collapsed: true,
          active: true,
          class: {
            link: 'rounded-xl before:rounded-xl after:hidden',
            linkLeadingIcon: 'text-white',
            linkLabel: 'text-white'
          }
        },
        {
          orientation: 'vertical',
          collapsed: true,
          class: {
            link: 'rounded-md after:hidden grid place-items-center w-12 h-12 mx-auto',
            linkLeadingIcon: 'size-6'
          }
        },
        {
          orientation: 'vertical',
          active: true,
          class: {
            linkLeadingIcon: 'text-white'
          }
        },
        {
          orientation: 'vertical',
          active: false,
          class: {
            link: 'hover:before:bg-white/4',
            linkLeadingIcon: 'text-white/50 group-hover:text-white/50',
            linkTrailingIcon: 'text-white/50 group-hover:text-white/50'
          }
        },
        {
          orientation: 'vertical',
          collapsed: false,
          class: {
            childList: 'ms-5 border-s border-none',
            childItem: 'ps-1.5 -ms-px',
            content: 'data-[state=open]:animate-[collapsible-down_200ms_ease-out] data-[state=closed]:animate-[collapsible-up_200ms_ease-out] overflow-hidden'
          }
        }

      ]
    }
  }
})
