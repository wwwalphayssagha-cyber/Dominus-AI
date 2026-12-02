
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform
} from 'react-native';

export default function App() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Bonjour ! Je suis DOMINUS, ton assistant intelligent créé par Alpha Yssagha Bah. Comment puis-je t’aider ?'
    }
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim() || loading) return;

    const question = message.trim();
    setMessage('');
    setMessages(prev => [...prev, { role: 'user', text: question }]);
    setLoading(true);

    try {
      const response = await fetch(
        'https://qspycjzowjazartmwpvd.supabase.co/functions/v1/dominus-chat',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': 'sb_publishable_SK499ECPjriwjFfBd8kJdw_acYOxUGK'
          },
          body: JSON.stringify({ message: question })
        }
      );

      const data = await response.json();

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: data.reply || 'Je n’ai pas pu obtenir de réponse.'
        }
      ]);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: 'Connexion impossible. Vérifie ta connexion Internet.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <Text style={styles.crown}>♛</Text>
        <Text style={styles.title}>DOMINUS</Text>
        <Text style={styles.subtitle}>UNE INTELLIGENCE SANS FRONTIÈRES</Text>
        <Text style={styles.status}>● EN LIGNE</Text>
      </View>

      <ScrollView style={styles.chat}>
        {messages.map((item, index) => (
          <View
            key={index}
            style={[
              styles.bubble,
              item.role === 'user' ? styles.userBubble : styles.aiBubble
            ]}
          >
            <Text style={styles.role}>
              {item.role === 'user' ? 'VOUS' : 'DOMINUS'}
            </Text>
            <Text style={styles.message}>{item.text}</Text>
          </View>
        ))}
        {loading && <ActivityIndicator color="#D4AF37" />}
      </ScrollView>

      <View style={styles.inputArea}>
        <TextInput
          style={styles.input}
          placeholder="Écris à DOMINUS..."
          placeholderTextColor="#888"
          value={message}
          onChangeText={setMessage}
          multiline
        />
        <TouchableOpacity style={styles.send} onPress={sendMessage}>
          <Text style={styles.sendText}>➤</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>DOMINUS AI • VERSION BÊTA</Text>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080808',
    paddingTop: 45
  },
  header: {
    alignItems: 'center',
    padding: 22,
    borderBottomWidth: 1,
    borderBottomColor: '#8C7025'
  },
  crown: {
    color: '#D4AF37',
    fontSize: 38
  },
  title: {
    color: '#D4AF37',
    fontSize: 30,
    fontWeight: 'bold',
    letterSpacing: 5
  },
  subtitle: {
    color: '#ddd',
    fontSize: 10,
    marginTop: 8,
    letterSpacing: 2
  },
  status: {
    color: '#42D392',
    fontSize: 10,
    marginTop: 12
  },
  chat: {
    flex: 1,
    padding: 15
  },
  bubble: {
    padding: 15,
    borderRadius: 12,
    marginBottom: 14,
    maxWidth: '90%'
  },
  aiBubble: {
    backgroundColor: '#191919',
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#705B20'
  },
  userBubble: {
    backgroundColor: '#332A13',
    alignSelf: 'flex-end'
  },
  role: {
    color: '#D4AF37',
    fontSize: 10,
    fontWeight: 'bold',
    marginBottom: 7
  },
  message: {
    color: '#fff',
    fontSize: 15,
    lineHeight: 22
  },
  inputArea: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#333'
  },
  input: {
    flex: 1,
    color: '#fff',
    backgroundColor: '#191919',
    borderRadius: 12,
    padding: 12,
    maxHeight: 100
  },
  send: {
    backgroundColor: '#D4AF37',
    padding: 14,
    borderRadius: 12,
    marginLeft: 8
  },
  sendText: {
    color: '#080808',
    fontSize: 20,
    fontWeight: 'bold'
  },
  footer: {
    color: '#777',
    textAlign: 'center',
    fontSize: 10,
    padding: 10
  }
});
        
