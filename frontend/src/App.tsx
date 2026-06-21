import { MantineProvider, Container, Title, Text } from '@mantine/core'

function App() {
  return (
    <MantineProvider defaultColorScheme="auto">
      <Container size="md" py="xl">
        <Title order={1}>📝 Notist</Title>
        <Text c="dimmed" mt="sm">
          A collaborative note-taking app. Coming soon...
        </Text>
      </Container>
    </MantineProvider>
  )
}

export default App
