import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { makeGuess, resetGame } from './App';

export default function GameScreen() {
  const [input, setInput] = useState('');
  const dispatch = useDispatch();
  const { secret, guesses, status } = useSelector((state) => state.game);

  const handleGuess = () => {
    const num = parseInt(input, 10);
    if (!isNaN(num)) {
      dispatch(makeGuess(num));
      setInput('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Угадай число от 1 до 100</Text>
      {status === 'won' ? (
        <>
          <Text style={styles.win}>Вы угадали! Число: {secret}</Text>
          <Button title="Играть снова" onPress={() => dispatch(resetGame())} />
        </>
      ) : (
        <>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={input}
            onChangeText={setInput}
            placeholder="Введите число"
          />
          <Button title="Проверить" onPress={handleGuess} />
          <Text>Попыток: {guesses.length}</Text>
          {guesses.length > 0 && (
            <Text>
              Последняя попытка: {guesses[guesses.length - 1]} —{' '}
              {guesses[guesses.length - 1] < secret ? 'больше' : 'меньше'}
            </Text>
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 20, marginBottom: 20 },
  input: { borderWidth: 1, width: 150, padding: 8, marginBottom: 10, textAlign: 'center' },
  win: { fontSize: 18, color: 'green', marginBottom: 10 },
});