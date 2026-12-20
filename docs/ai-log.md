# AI Usage Log

## Prompt Used
Used to generate the initial reusable `MessageBubble` component (`src/components/MessageBubble.tsx`):

```text
Create a reusable React Native TypeScript component called MessageBubble
that displays a chat message. It should:
- Show outgoing messages aligned right with accent background color
- Show incoming messages aligned left with surface color
- Display sender name for incoming group messages
- Display timestamp and read indicator (✓ / ✓✓) for outgoing
- Support optional image attachment
- Read theme colors from a React Context called useApp()
```

## AI Output (Summary)
Generated the initial `MessageBubble` component using `View`, `Text`, `Image`, and `StyleSheet` with conditional alignment, optional image preview, timestamp display, and read receipts (`✓` / `✓✓`).

## Manual Review & Adjustments
- Showed `senderName` only for incoming group messages (`!message.outgoing && senderName`).
- Connected bubble colors directly to `theme.bubbleOut` and `theme.bubbleIn` from `useApp()`.
- Added `maxWidth: '78%'` so long messages do not span the full screen width.
- Connected message text size to `theme.fontSize` so changes in `ChatAppearanceScreen` preview live.
- Fixed tab key matching in `SharedMediaScreen.tsx` (`'media' | 'file' | 'link'`) to match `src/data/mockData.ts`.
- Wired `NewChannelScreen.tsx` photo URL input to state and updated `PrivateChatScreen.tsx` / `GroupChatScreen.tsx` to update chat list `lastMessage` and `time` when sending a message.
- Updated `ContactProfileScreen.tsx` and `SharedMediaScreen.tsx` to look up or create the correct private chat and filter shared media by `chatId`.
