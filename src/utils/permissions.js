export const permissions = {
  admin: {
    canCreateEvent: true,
    canEditEvent: true,
    canDeleteEvent: true,
    canCreateTable: true,
    canEditTable: true,
    canDeleteTable: true,
    canJoinTable: false
  },

  master: {
    canCreateEvent: false,
    canEditEvent: false,
    canDeleteEvent: false,
    canCreateTable: true,
    canEditTable: true,
    canDeleteTable: true,
    canJoinTable: false
  },

  player: {
    canCreateEvent: false,
    canEditEvent: false,
    canDeleteEvent: false,
    canCreateTable: false,
    canEditTable: false,
    canDeleteTable: false,
    canJoinTable: true
  }
}
