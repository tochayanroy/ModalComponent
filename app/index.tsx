import React, { useState } from 'react'
import { Button, Modal, StyleSheet, Text, View } from 'react-native'

const index = () => {
	const[visible, setVisible] = useState(false)

	return (
		<View style={styles.container}>
			<Text style={styles.txt}>Chayan Roy</Text>
			<Button title='Visible' onPress={()=>{setVisible(true)}}></Button>
			<Modal visible={visible} transparent={true} animationType="slide">
				<View style={styles.container}>
					<View style={styles.box}>
						<Text style={styles.txt}>This is a Modal</Text>
						<Button title='In Visible' onPress={()=>{setVisible(false)}}></Button>
					</View>
				</View>
			</Modal>

		</View>
	)
}

export default index

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center'
	},
	txt: {
		fontSize: 50,
		fontWeight: 'bold'
	},
	box: {
		height: 300,
		width: 300,
		backgroundColor: 'green',
	}
})