function getChatId(user1Id, user2Id) {
  return [user1Id, user2Id].sort().join("_");
}
export default getChatId;