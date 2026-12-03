
import React, { useState, useRef, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  FlatList,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Keyboard
} from 'react-native';

const GOLD = '#D4AF37';
const BG = '#080808';

const MODULES = [
  { id: 'chat', icon: '♛', name: 'DOMINUS Chat', desc: 'Intelligence et conversation' },
  { id: 'create', icon: '✧', name: 'DOMINUS Create', desc: 'Création et imagination' },
  { id: 'reader', icon: '▤', name: 'DOMINUS Reader', desc: 'Lecture et analyse de PDF' },
  { id: 'academy', icon: '🎓', name: 'DOMINUS Academy', desc: 'Apprendre et progresser' },
  { id: 'code', icon: '</>', name: 'DOMINUS Code', desc: 'Programmation et développement' },
  { id: 'settings', icon: '⚙', name: 'Paramètres', desc: 'Configuration de l’application' }
];

export default function App() {
  const [page, setPage] = useState('home');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Bonjour ! Je suis DOMINUS, ton assistant intelligent créé par Alpha Yssagha Bah. Comment puis-je t’aider ?'
    }
  ]);
  const [loading, setLoading] = useState(false);

  const chatRef = useRef(null);
  const inputRef = useRef(null);

  const [clock, setClock] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (page === 'chat') {
      setTimeout(() => {
        chatRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages, loading, page]);

  const dateText = clock.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const timeText = clock.toLocaleTimeString('fr-FR', {
    hour: '2-digit',
    minute: '2-digit'
  });

  const sendMessage = async () => {
    if (!message.trim() || loading) return;

    const question = message.trim();
    setMessage('');

    setMessages(prev => [
      ...prev,
      { role: 'user', text: question }
    ]);

    setLoading(true);
    Keyboard.dismiss();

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

      if (!response.ok) {
        throw new Error('Erreur de connexion');
      }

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

  const goBack = () => {
    Keyboard.dismiss();
    setPage('home');
  };

  const renderHome = () => (
    <ScrollView contentContainerStyle={styles.homeContent}>
      <View style={styles.brand}>
        <Text style={styles.crown}>♛</Text>
        <Text style={styles.logo}>DOMINUS</Text>
        <Text style={styles.subtitle}>
          UNE INTELLIGENCE SANS FRONTIÈRES
        </Text>
        <View style={styles.line} />
        <Text style={styles.welcome}>BIENVENUE</Text>
        <Text style={styles.welcomeText}>
          L’intelligence à votre service.
        </Text>
        <Text style={styles.date}>{dateText}</Text>
        <Text style={styles.date}>{timeText}</Text>
      </View>

      <TouchableOpacity
        style={styles.enterButton}
        onPress={() => setPage('menu')}
      >
        <Text style={styles.enterText}>ENTRER DANS DOMINUS  →</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>VOTRE ESPACE INTELLIGENT</Text>

      <View style={styles.moduleGrid}>
        {MODULES.map(item => (
          <TouchableOpacity
            key={item.id}
            style={styles.moduleCard}
            onPress={() => setPage(item.id)}
          >
            <Text style={styles.moduleIcon}>{item.icon}</Text>
            <Text style={styles.moduleName}>{item.name}</Text>
            <Text style={styles.moduleDesc}>{item.desc}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.footer}>DOMINUS AI • VERSION 1.1</Text>
    </ScrollView>
  );

  const renderMenu = () => (
    <ScrollView contentContainerStyle={styles.menuContent}>
      <Text style={styles.pageTitle}>♛ DOMINUS</Text>
      <Text style={styles.pageSubtitle}>CHOISISSEZ VOTRE ESPACE</Text>

      {MODULES.map(item => (
        <TouchableOpacity
          key={item.id}
          style={styles.menuCard}
          onPress={() => setPage(item.id)}
        >
          <Text style={styles.menuIcon}>{item.icon}</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.moduleName}>{item.name}</Text>
            <Text style={styles.moduleDesc}>{item.desc}</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.footer}>DOMINUS AI • VERSION 1.1</Text>
    </ScrollView>
  );

  const renderChat = () => (
    <KeyboardAvoidingView
      style={styles.chatContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 20 : 0}
    >
      <FlatList
        ref={chatRef}
        style={styles.chat}
        contentContainerStyle={styles.chatContent}
        data={messages}
        keyExtractor={(_, index) => String(index)}
        onContentSizeChange={() =>
          chatRef.current?.scrollToEnd({ animated: true })
        }
        renderItem={({ item }) => (
          <View
            style={[
              styles.bubble,
              item.role === 'user'
                ? styles.userBubble
                : styles.aiBubble
            ]}
          >
            <Text style={styles.role}>
              {item.role === 'user' ? 'VOUS' : 'DOMINUS'}
            </Text>
            <Text style={styles.messageText}>{item.text}</Text>
          </View>
        )}
        ListFooterComponent={
          loading ? (
            <View style={styles.loading}>
              <ActivityIndicator color={GOLD} size="small" />
              <Text style={styles.loadingText}>DOMINUS réfléchit...</Text>
            </View>
          ) : null
        }
        keyboardShouldPersistTaps="handled"
      />

      <View style={styles.inputArea}>
        <TextInput
          ref={inputRef}
          style={styles.input}
          placeholder="Écris à DOMINUS..."
          placeholderTextColor="#888"
          value={message}
          onChangeText={setMessage}
          multiline
          maxLength={5000}
        />
        <TouchableOpacity
          style={styles.send}
          onPress={sendMessage}
          disabled={loading}
        >
          <Text style={styles.sendText}>➤</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );

  const renderPlaceholder = (title, description) => (
    <View style={styles.placeholder}>
      <Text style={styles.crown}>♛</Text>
      <Text style={styles.pageTitle}>{title}</Text>
      <Text style={styles.placeholderText}>{description}</Text>
      <View style={styles.comingSoon}>
        <Text style={styles.comingSoonText}>MODULE EN DÉVELOPPEMENT</Text>
      </View>
      <Text style={styles.smallText}>
        Cette fonctionnalité sera intégrée progressivement.
      </Text>
    </View>
  );

  const renderPage = () => {
    switch (page) {
      case 'home':
        return renderHome();
      case 'menu':
        return renderMenu();
      case 'chat':
        return renderChat();
      case 'create':
        return renderPlaceholder(
          'DOMINUS CREATE',
          'Imaginez, créez et donnez vie à vos idées.'
        );
      case 'reader':
        return renderPlaceholder(
          'DOMINUS READER',
          'Importez et analysez vos documents.'
        );
      case 'academy':
        return renderPlaceholder(
          'DOMINUS ACADEMY',
          'Apprenez, entraînez-vous et progressez.'
        );
      case 'code':
        return renderPlaceholder(
          'DOMINUS CODE',
          'Programmez et développez vos projets.'
        );
      case 'settings':
        return renderPlaceholder(
          'PARAMÈTRES',
          'Gérez votre expérience DOMINUS.'
        );
      default:
        return renderHome();
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={BG}
        barStyle="light-content"
      />

      {page !== 'home' && (
        <View style={styles.topBar}>
          <TouchableOpacity onPress={goBack}>
            <Text style={styles.back}>‹ RETOUR</Text>
          </TouchableOpacity>
          <Text style={styles.topTitle}>DOMINUS AI</Text>
          <Text style={styles.topClock}>{timeText}</Text>
        </View>
      )}

      {renderPage()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG
  },
  homeContent: {
    flexGrow: 1,
    padding: 20,
    paddingTop: 35
  },
  brand: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 35
  },
  crown: {
    color: GOLD,
    fontSize: 54,
    textAlign: 'center'
  },
  logo: {
    color: GOLD,
    fontSize: 34,
    fontWeight: 'bold',
    letterSpacing: 6
  },
  subtitle: {
    color: '#ddd',
    fontSize: 10,
    letterSpacing: 2,
    marginTop: 10,
    textAlign: 'center'
  },
  line: {
    width: 90,
    height: 1,
    backgroundColor: GOLD,
    marginVertical: 25
  },
  welcome: {
    color: GOLD,
    fontSize: 23,
    fontWeight: 'bold',
    letterSpacing: 3
  },
  welcomeText: {
    color: '#ddd',
    fontSize: 14,
    marginTop: 12
  },
  date: {
    color: '#888',
    fontSize: 12,
    marginTop: 8
  },
  enterButton: {
    backgroundColor: GOLD,
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    marginBottom: 35
  },
  enterText: {
    color: BG,
    fontWeight: 'bold',
    letterSpacing: 1
  },
  sectionTitle: {
    color: GOLD,
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 15
  },
  moduleGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },
  moduleCard: {
    width: '48%',
    backgroundColor: '#171717',
    borderColor: '#57451C',
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    minHeight: 125
  },
  moduleIcon: {
    color: GOLD,
    fontSize: 27,
    marginBottom: 10
  },
  moduleName: {
    color: GOLD,
    fontSize: 13,
    fontWeight: 'bold'
  },
  moduleDesc: {
    color: '#aaa',
    fontSize: 11,
    marginTop: 6
  },
  footer: {
    color: '#666',
    textAlign: 'center',
    fontSize: 10,
    marginTop: 25,
    marginBottom: 15
  },
  menuContent: {
    padding: 20
  },
  pageTitle: {
    color: GOLD,
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: 3,
    marginTop: 20
  },
  pageSubtitle: {
    color: '#aaa',
    textAlign: 'center',
    fontSize: 11,
    marginTop: 10,
    marginBottom: 25
  },
  menuCard: {
    backgroundColor: '#171717',
    borderWidth: 1,
    borderColor: '#57451C',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center'
  },
  menuIcon: {
    color: GOLD,
    fontSize: 27,
    width: 50
  },
  arrow: {
    color: GOLD,
    fontSize: 28
  },
  topBar: {
    minHeight: 55,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#57451C'
  },
  back: {
    color: GOLD,
    fontSize: 13,
    fontWeight: 'bold'
  },
  topTitle: {
    color: GOLD,
    fontWeight: 'bold',
    letterSpacing: 2
  },
  topClock: {
    color: '#aaa',
    fontSize: 12
  },
  chatContainer: {
    flex: 1
  },
  chat: {
    flex: 1
  },
  chatContent: {
    padding: 15,
    flexGrow: 1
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
    color: GOLD,
    fontSize: 10,
    fontWeight: 'bold',
    marginBottom: 7
  },
  messageText: {
    color: '#fff',
    fontSize: 15,
    lineHeight: 22
  },
  loading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12
  },
  loadingText: {
    color: GOLD,
    fontSize: 12
  },
  inputArea: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#333',
    backgroundColor: BG
  },
  input: {
    flex: 1,
    color: '#fff',
    backgroundColor: '#191919',
    borderRadius: 12,
    padding: 12,
    maxHeight: 110,
    fontSize: 15
  },
  send: {
    backgroundColor: GOLD,
    padding: 14,
    borderRadius: 12,
    marginLeft: 8
  },
  sendText: {
    color: BG,
    fontSize: 20,
    fontWeight: 'bold'
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25
  },
  placeholderText: {
    color: '#ddd',
    fontSize: 15,
    textAlign: 'center',
    marginTop: 20,
    lineHeight: 24
  },
  comingSoon: {
    borderWidth: 1,
    borderColor: GOLD,
    padding: 14,
    borderRadius: 10,
    marginTop: 30
  },
  comingSoonText: {
    color: GOLD,
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1
  },
  smallText: {
    color: '#888',
    textAlign: 'center',
    fontSize: 11,
    marginTop: 18
  }
});
